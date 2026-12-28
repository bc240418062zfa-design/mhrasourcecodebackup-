import type { ReactNode } from 'react';

/**
 * Minimal renderer for the controlled research write-up markdown in
 * src/data/. Supports only what that document uses: headings, paragraphs,
 * bold, italic, bare URLs, bullet lists and pipe tables. The source words
 * are rendered exactly; no content is rewritten here.
 */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|https?:\/\/[^\s)]+)/g).filter(Boolean);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (linkMatch) {
      return <a key={key} href={linkMatch[2]} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{linkMatch[1]}</a>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={key} className="font-mono text-[0.9em] text-on-surface">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={key} className="text-on-surface font-semibold">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }
    if (/^https?:\/\//.test(part)) {
      return (
        <a key={key} href={part} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">
          {part}
        </a>
      );
    }
    return <span key={key}>{part}</span>;
  });
}

export function MarkdownArticle({ markdown, skipTitle = false }: { markdown: string; skipTitle?: boolean }) {
  const lines = markdown.split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockIndex = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i += 1; continue; }

    if (line.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        if (!cells.every((c) => /^:?-{3,}:?$/.test(c))) rows.push(cells);
        i += 1;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={blockIndex++} className="overflow-x-auto rounded-xl border border-outline/20 my-6">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-surface-container">
                {head.map((cell, ci) => (
                  <th key={ci} className="px-4 py-3 font-semibold text-on-surface">{renderInline(cell, `th-${blockIndex}-${ci}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, ri) => (
                <tr key={ri} className="border-t border-outline/15">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-4 py-3 text-on-surface-variant align-top">{renderInline(cell, `td-${blockIndex}-${ri}-${ci}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <ul key={blockIndex++} className="list-disc pl-6 space-y-2 my-4 text-on-surface-variant leading-relaxed">
          {items.map((item, ii) => <li key={ii}>{renderInline(item, `li-${blockIndex}-${ii}`)}</li>)}
        </ul>,
      );
      continue;
    }

    if (line === '---') { i += 1; blocks.push(<hr key={blockIndex++} className="border-outline/20 my-8" />); continue; }
    if (line.startsWith('```')) {
      const code: string[] = []; i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) { code.push(lines[i]); i += 1; }
      i += 1;
      blocks.push(<pre key={blockIndex++} className="overflow-x-auto rounded-xl border border-outline/20 bg-surface-container p-4 my-6 text-sm text-on-surface-variant">{code.join('\n')}</pre>);
      continue;
    }
    if (line.startsWith('> ')) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) { quote.push(lines[i].trim().replace(/^>\s?/, '')); i += 1; }
      blocks.push(<blockquote key={blockIndex++} className="border-l-4 border-primary/50 pl-5 my-6 text-on-surface-variant leading-relaxed">{quote.map((q, qi) => <p key={qi}>{renderInline(q, `q-${blockIndex}-${qi}`)}</p>)}</blockquote>);
      continue;
    }
    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) { items.push(lines[i].trim().replace(/^\d+\.\s/, '')); i += 1; }
      blocks.push(<ol key={blockIndex++} className="list-decimal pl-6 space-y-2 my-4 text-on-surface-variant leading-relaxed">{items.map((item, ii) => <li key={ii}>{renderInline(item, `ol-${blockIndex}-${ii}`)}</li>)}</ol>);
      continue;
    }
    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      i += 1;
      if (level === 1 && skipTitle) continue;
      if (level === 1) {
        blocks.push(<h1 key={blockIndex++} className="font-headline font-extrabold text-3xl sm:text-4xl text-on-surface tracking-tight leading-tight mb-6">{renderInline(text, `h-${blockIndex}`)}</h1>);
      } else if (level === 2) {
        blocks.push(<h2 key={blockIndex++} className="font-headline font-bold text-2xl text-on-surface tracking-tight mt-10 mb-4">{renderInline(text, `h-${blockIndex}`)}</h2>);
      } else {
        blocks.push(<h3 key={blockIndex++} className="font-headline font-bold text-lg text-on-surface mt-8 mb-3">{renderInline(text, `h-${blockIndex}`)}</h3>);
      }
      continue;
    }

    const paragraph: string[] = [line.replace(/\s{2}$/, '')];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('- ') &&
      !lines[i].trim().startsWith('>') &&
      !/^\d+\.\s/.test(lines[i].trim())
    ) {
      paragraph.push(lines[i].trim().replace(/\s{2}$/, ''));
      i += 1;
    }
    blocks.push(
      <p key={blockIndex++} className="text-on-surface-variant leading-relaxed my-4">
        {paragraph.map((segment, si) => (
          <span key={si}>
            {si > 0 && <br />}
            {renderInline(segment, `p-${blockIndex}-${si}`)}
          </span>
        ))}
      </p>,
    );
  }

  return <div>{blocks}</div>;
}
