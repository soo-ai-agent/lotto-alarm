/** 문장 속 `{이름}` 을 값으로 채운다 — 문장은 enum 에, 값은 부르는 쪽에 둔다. */
export function fillMessage(template: string, values: Record<string, string>): string {
  let filled = template;
  for (const [name, value] of Object.entries(values)) {
    filled = filled.split(`{${name}}`).join(value);
  }
  return filled;
}
