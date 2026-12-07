const icons = new Set([
  "gradio",
  "pydantic",
  "langchain",
  "langgraph",
  "llamaindex",
  "chroma",
  "pinecone",
  "vllm",
  "zapier",
  "hubspot",
  "python",
  "typescript",
  "rust",
  "bash",
  "kotlin",
  "react",
  "tanstack",
  "streamlit",
  "fastapi",
  "nodejs",
  "pytorch",
  "huggingface",
  "ollama",
  "postgresql",
  "redis",
  "sqlite",
  "docker",
  "googlecloud",
  "cloudflare",
  "githubactions",
  "linux",
  "git",
  "github",
  "neovim",
  "zed",
  "jupyter",
  "n8n",
  "salesforce",
  "apify",
]);

export function TechIcon({
  name,
  icon,
  className,
  showNativeTooltip = true,
}: {
  name: string;
  icon: string;
  className?: string;
  showNativeTooltip?: boolean;
}) {
  return (
    <span
      className={className ?? "tech-icon"}
      data-tech-icon={icon}
      role="img"
      aria-label={name}
      title={showNativeTooltip ? name : undefined}
    >
      {icons.has(icon) ? (
        <img
          src={`/icons/tech/${icon}.svg`}
          alt=""
          width={40}
          height={40}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
      ) : (
        <span aria-hidden="true">{name.slice(0, 1)}</span>
      )}
    </span>
  );
}
