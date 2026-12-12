export function fillMessage(message: string, values: Record<string, string | number>): string {
  return message.replace(/\{(\w+)\}/g, (placeholder, key: string) => {
    return String(values[key] ?? placeholder);
  });
}
