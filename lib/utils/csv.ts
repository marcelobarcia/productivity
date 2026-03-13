import { DailySummaryRow } from "@/lib/schema/types";

export const summaryToCsv = (rows: DailySummaryRow[]) => {
  const header = ["Task", "Estimated", "Actual", "Sessions", "Status"];
  const lines = rows.map((r) =>
    [r.taskTitle, String(r.estimatedMinutes), String(r.actualMinutes), String(r.sessionsCount), r.status]
      .map((field) => `"${field.replaceAll('"', '""')}"`)
      .join(",")
  );

  return [header.join(","), ...lines].join("\n");
};

export const downloadCsv = (name: string, content: string) => {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", name);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
