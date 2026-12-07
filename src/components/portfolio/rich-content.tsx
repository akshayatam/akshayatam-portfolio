import type { ContentBlock } from "@/content/types";
import { CodeBlock } from "./code-block";
import { LightboxImage } from "./media";

export function RichContent({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose-custom">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading":
            return b.level === 3 ? <h3 key={i}>{b.text}</h3> : <h2 key={i}>{b.text}</h2>;

          case "paragraph":
            return <p key={i}>{b.text}</p>;

          case "list":
            return (
              <ul key={i}>
                {b.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            );

          case "quote":
            return <blockquote key={i}>{b.text}</blockquote>;

          case "code":
            return (
              <CodeBlock key={i} code={b.code} {...(b.language ? { language: b.language } : {})} />
            );

          case "image":
            return <LightboxImage key={i} src={b.src} alt={b.alt} />;

          case "table":
            return (
              <div key={i} className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      {b.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, k) => (
                          <td key={k}>{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
