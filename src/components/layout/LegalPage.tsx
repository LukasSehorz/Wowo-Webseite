import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import type { LegalBlock, LegalSection, LegalText } from "@/content/legal";

type LegalPageProps = {
  heading: string;
  /** date the text was last revised, shown under the heading */
  asOf?: string;
  children: ReactNode;
};

/** Narrow typographic page (760 px) for the imprint and the privacy policy. */
export function LegalPage({ heading, asOf, children }: LegalPageProps) {
  return (
    <Section padded={false} className="pt-11 pb-section md:pt-16">
      <Container>
        <div className="mx-auto max-w-[760px]">
          <h1 className="h2-std hyphens-manual">{heading}</h1>
          {asOf ? <p className="mt-4 text-[0.9375rem] leading-normal text-slate-500">{asOf}</p> : null}
          <div className="mt-10 md:mt-12">{children}</div>
        </div>
      </Container>
    </Section>
  );
}

type LegalListProps = { items: { label: string; value: ReactNode }[] };

/** Label and value rows separated by hairlines. */
export function LegalList({ items }: LegalListProps) {
  return (
    <dl className="border-t border-line">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
        >
          <dt className="text-[0.9375rem] leading-normal text-slate-500">{item.label}</dt>
          <dd className="text-base leading-normal [overflow-wrap:anywhere]">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Text({ text }: { text: LegalText }) {
  if (typeof text === "string") return <>{text}</>;
  return (
    <>
      {text.map((part, index) =>
        typeof part === "string" ? (
          part
        ) : (
          <TextLink key={index} href={part.href} variant="cta" className="[overflow-wrap:anywhere]">
            {part.label}
          </TextLink>
        ),
      )}
    </>
  );
}

type LegalBlockViewProps = {
  block: LegalBlock;
  /** inside a label and value row: no paragraph spacing of its own */
  inline?: boolean;
};

/** One block of legal copy: paragraph, address block (one line each), bulleted list or highlighted box. */
export function LegalBlockView({ block, inline = false }: LegalBlockViewProps) {
  if (typeof block === "object" && "sub" in block) {
    return <h3 className="pt-3 text-base font-semibold leading-[1.5] hyphens-manual">{block.sub}</h3>;
  }
  if (typeof block === "object" && "box" in block) {
    return (
      <aside className="rounded-stat bg-mist px-6 py-5 md:px-7 md:py-6">
        <p className="title-sm">{block.box.title}</p>
        <div className="mt-3 space-y-3">
          {block.box.text.map((text, index) => (
            <p key={index} className="text-base leading-[1.6]">
              <Text text={text} />
            </p>
          ))}
        </div>
      </aside>
    );
  }
  if (typeof block === "object" && "list" in block) {
    return (
      <ul className="list-disc space-y-2 pl-5 text-base leading-[1.6] marker:text-slate-500">
        {block.list.map((item, index) => (
          <li key={index}>
            <Text text={item} />
          </li>
        ))}
      </ul>
    );
  }
  const Tag = inline ? "span" : "p";
  const classes = inline ? undefined : "text-base leading-[1.6]";
  if (typeof block === "object" && "lines" in block) {
    return (
      <Tag className={classes}>
        {block.lines.map((line, index) => (
          <span key={index} className="block">
            <Text text={line} />
          </span>
        ))}
      </Tag>
    );
  }
  return (
    <Tag className={classes}>
      <Text text={block} />
    </Tag>
  );
}

type LegalSectionsProps = { sections: LegalSection[]; numbered?: boolean };

/** Running legal text: numbered headings, paragraphs, address blocks, lists and links. */
export function LegalSections({ sections, numbered = false }: LegalSectionsProps) {
  return (
    <div className="space-y-10">
      {sections.map((section, index) => (
        <section key={section.heading}>
          <h2 className="title-sm hyphens-manual">
            {numbered ? `${index + 1}. ` : null}
            {section.heading}
          </h2>
          <div className="mt-3 space-y-4">
            {section.blocks.map((block, blockIndex) => (
              <LegalBlockView key={blockIndex} block={block} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
