/** 단일 HTTP 클라이언트. 서버 통신은 api/ 에서 이 함수만 쓴다 */
export interface ApiResult<T> {
  status: number;
  body: T | null;
}

const TIMEOUT_MS = 8000;

export async function getJson<T>(url: string): Promise<ApiResult<T>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, { signal: controller.signal });
    const body: T | null = response.ok ? ((await response.json()) as T) : null;
    return { status: response.status, body };
  } finally {
    clearTimeout(timer);
  }
}
