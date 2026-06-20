export type PerformanceLabel = "Excellent" | "Good" | "Average" | "Needs Improvement";

export function getPerformanceLabel(cgpa: number): PerformanceLabel {
  if (cgpa >= 8.5) return "Excellent";
  if (cgpa >= 7) return "Good";
  if (cgpa >= 5.5) return "Average";
  return "Needs Improvement";
}

export function getGradeLabel(percentage: number): string {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 50) return "D";
  return "Needs Improvement";
}

export function formatNumber(value: number, digits = 2): string {
  return Number.isFinite(value) ? value.toFixed(digits) : "0.00";
}

export function copyText(text: string): Promise<void> {
  if (typeof navigator === "undefined" || !navigator.clipboard) {
    return Promise.resolve();
  }

  return navigator.clipboard.writeText(text);
}

export function exportResultAsPdf(title: string, body: string) {
  if (typeof window === "undefined") return false;

  const printable = window.open("", "_blank", "width=720,height=840");
  if (!printable) return false;
  const safeTitle = escapeHtml(title);
  const safeBody = escapeHtml(body);

  printable.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>${title}</title>
        <style>
          body { font-family: Inter, Arial, sans-serif; padding: 40px; color: #111827; line-height: 1.6; }
          .card { border: 1px solid #d1d5db; border-radius: 18px; padding: 28px; }
          h1 { margin: 0 0 12px; font-size: 26px; }
          pre { white-space: pre-wrap; font: inherit; margin: 0; }
          .meta { margin-top: 24px; color: #6b7280; font-size: 13px; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>${safeTitle}</h1>
          <pre>${safeBody}</pre>
          <p class="meta">Generated with Student Toolkit by Aryan Mandavgode.</p>
        </div>
        <script>
          window.addEventListener("load", () => {
            window.print();
            window.setTimeout(() => window.close(), 400);
          });
        </script>
      </body>
    </html>
  `);
  printable.document.close();
  return true;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
