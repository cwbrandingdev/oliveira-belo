import type { ContentBlock } from "@/config/services";

/** Renderiza o texto extraído: parágrafos, subtítulos e listas. */
export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  const groups: (ContentBlock | ContentBlock[])[] = [];

  for (const block of blocks) {
    const last = groups.at(-1);

    if (block.type !== "li") groups.push(block);
    else if (Array.isArray(last)) last.push(block);
    else groups.push([block]);
  }

  return (
    <div className="space-y-6 text-[1.0625rem] leading-[1.85]">
      {groups.map((group, index) => {
        if (Array.isArray(group)) {
          return (
            <ul key={index} className="space-y-2">
              {group.map((item) => (
                <li key={item.text} className="flex gap-4">
                  <span className="mt-3 size-1.5 shrink-0 rotate-45 bg-gold" />
                  {item.text}
                </li>
              ))}
            </ul>
          );
        }

        if (group.type === "h") {
          return (
            <h2
              key={index}
              className="pt-8 font-display text-3xl leading-tight md:text-4xl"
            >
              {group.text}
            </h2>
          );
        }

        return (
          <p key={index} className="text-foreground/80">
            {group.text}
          </p>
        );
      })}
    </div>
  );
}
