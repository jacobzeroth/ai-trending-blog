import type { Tool } from "@/lib/tools";
import { toolUrl } from "@/lib/tools";

/** A single AI-tool card showing name, description and a CTA link. */
export default function ToolCard({ tool }: { tool: Tool }) {
  const href = toolUrl(tool);
  const hasReferral = Boolean(tool.referralUrl?.trim());

  return (
    <article className="tool-card">
      <div className="tool-card-top">
        <span className="tool-icon" aria-hidden="true">
          {tool.name.charAt(0).toUpperCase()}
        </span>
        <div>
          <h3>{tool.name}</h3>
          <span className="tool-cat">{tool.category}</span>
        </div>
      </div>

      <p>{tool.description}</p>
      <span className="tool-free">{tool.freeTier}</span>

      <a
        href={href}
        target="_blank"
        rel={hasReferral ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer"}
        className="btn btn-primary btn-sm"
      >
        {hasReferral ? "Get started ↗" : "Visit official site ↗"}
      </a>
    </article>
  );
}
