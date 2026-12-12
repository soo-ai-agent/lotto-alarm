export type ApiResult<T> = { ok: true; body: T } | { ok: false };

const TIMEOUT_MS: number = 8000;

export async function getJson<T>(url: string): Promise<ApiResult<T>> {
  const controller = new AbortController();
  const timer: number = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response: Response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      return { ok: false };
    }
    // 응답 본문의 모양은 서버 계약(T)을 믿는다 — fetch 는 형태를 모른 채 넘겨준다
    const body: T = await response.json();
    return { ok: true, body };
  } finally {
    clearTimeout(timer);
  }
}
