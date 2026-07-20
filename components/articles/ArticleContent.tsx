import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import CodeBlock from "./CodeBlock";

interface Props {
  content: string;
}

export default function ArticleContent({
  content,
}: Props) {
  return (
    <article
      className="
        prose
        prose-invert
        max-w-none
      "
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code(props) {
            return <CodeBlock {...props} />;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}