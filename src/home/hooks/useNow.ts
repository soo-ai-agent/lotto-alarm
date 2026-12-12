import { useEffect, useState } from 'react';

/** 1초마다 바뀌는 지금 시각 — 추첨까지 남은 시간을 매초 다시 그린다 */
export function useNow(): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer: number = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return now;
}
