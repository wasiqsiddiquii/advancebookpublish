import { marked } from "marked";

export default function Markdown({ md, className = "prose-abp" }: { md: string; className?: string }) {
  const html = marked.parse(md || "", { async: false, gfm: true, breaks: false }) as string;
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
