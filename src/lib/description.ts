const HEADING = /^(how to use|directions?|ingredients|key ingredients|full ingredients|benefits|key benefits|features|warnings?|suitable for|skin type)\s*:?$/i;

/** Splits a product description into titled sections ("How to use", "Ingredients"…). */
export function descriptionSections(description: string) {
  const sections: { title: string; lines: string[] }[] = [{ title: "About this product", lines: [] }];
  for (const raw of description.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const heading = line.match(HEADING);
    if (heading) {
      const title = /^directions?|^how to use/i.test(heading[1]) ? "How to use" : heading[1];
      sections.push({ title: title[0].toUpperCase() + title.slice(1).toLowerCase(), lines: [] });
    } else {
      sections[sections.length - 1].lines.push(line);
    }
  }
  return sections.filter((s) => s.lines.length > 0);
}
