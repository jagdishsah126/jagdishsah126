// Treat filenames, human-readable titles and mixed-case stack names alike.
export function matches(query: string, fields: string[]) {
  const normalize = (text: string) =>
    text
      .toLowerCase()
      .replace(/[_\s-]+/g, " ")
      .trim();
  const text = normalize(fields.join(" "));
  return normalize(query)
    .split(" ")
    .every((word) => text.includes(word));
}
