import { buildCharterMarkdown } from "./exportMarkdown";

const markdownToHtml = (markdown) =>
  markdown
    .replace(/^# (.*)$/gm, "<h1>$1</h1>")
    .replace(/^## (.*)$/gm, "<h2>$1</h2>")
    .replace(/^### (.*)$/gm, "<h3>$1</h3>")
    .replace(/^\- (.*)$/gm, "<li>$1</li>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/\| (.*) \|/g, (line) => line);

export const printCharterPdf = (useCase) => {
  const markdown = buildCharterMarkdown(useCase);
  const html = markdownToHtml(markdown)
    .replace(/<p><li>/g, "<ul><li>")
    .replace(/<\/li><\/p>/g, "</li></ul>")
    .replace(/\|(.+)\|/g, (match) => `<pre>${match}</pre>`);

  const popup = window.open("", "_blank", "width=900,height=1200");
  if (!popup) {
    window.print();
    return;
  }

  popup.document.write(`<!doctype html>
<html>
  <head>
    <title>${useCase.title || "AI CoE Charter"}</title>
    <style>
      body { font-family: Arial, sans-serif; color: #111827; margin: 42px; line-height: 1.55; }
      h1 { font-size: 28px; margin: 0 0 18px; }
      h2 { font-size: 16px; margin: 22px 0 8px; border-bottom: 1px solid #E5E7EB; padding-bottom: 6px; }
      h3 { font-size: 13px; margin: 14px 0 4px; }
      p { margin: 0 0 10px; }
      ul { margin: 0 0 12px 20px; }
      pre { white-space: pre-wrap; border: 1px solid #E5E7EB; padding: 10px; border-radius: 6px; background: #F8FAFC; font-family: Arial, sans-serif; }
      @media print { body { margin: 28px; } }
    </style>
  </head>
  <body><p>${html}</p><script>window.onload = () => { window.print(); };</script></body>
</html>`);
  popup.document.close();
};
