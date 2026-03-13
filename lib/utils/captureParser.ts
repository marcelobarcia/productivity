import { addDays, format, isValid, parse } from "date-fns";
import { ParsedCapture } from "@/lib/schema/types";

const DATE_FORMATS = ["yyyy-MM-dd", "MM/dd", "MMM d"] as const;

const parseDateToken = (token: string): string | undefined => {
  const lower = token.toLowerCase();
  if (lower === "today") return format(new Date(), "yyyy-MM-dd");
  if (lower === "tomorrow") return format(addDays(new Date(), 1), "yyyy-MM-dd");

  for (const fmt of DATE_FORMATS) {
    const parsed = parse(token, fmt, new Date());
    if (isValid(parsed)) return format(parsed, "yyyy-MM-dd");
  }

  return undefined;
};

export const parseQuickCapture = (input: string): ParsedCapture => {
  const words = input.trim().split(/\s+/).filter(Boolean);
  const tags = words.filter((w) => w.startsWith("#")).map((w) => w.replace("#", ""));
  const priority = words.find((w) => /^p[1-3]$/i.test(w))?.toLowerCase() as
    | "p1"
    | "p2"
    | "p3"
    | undefined;

  const minutes = words.find((w) => /^\d+m$/i.test(w));
  const estimatedMinutes = minutes ? Number.parseInt(minutes, 10) : undefined;
  const project = words.find((w) => w.startsWith("@"))?.slice(1);

  const dateToken = words.find((w) => parseDateToken(w));
  const scheduledDate = dateToken ? parseDateToken(dateToken) : undefined;

  const title = words
    .filter(
      (w) =>
        !w.startsWith("#") &&
        !/^p[1-3]$/i.test(w) &&
        !/^\d+m$/i.test(w) &&
        !w.startsWith("@") &&
        !parseDateToken(w)
    )
    .join(" ");

  return {
    title: title || input,
    estimatedMinutes,
    priority,
    tags,
    project,
    scheduledDate
  };
};
