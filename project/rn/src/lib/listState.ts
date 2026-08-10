/** 목록 3상태 표현형 */
export enum ListStatus {
  OK = 'OK',
  EMPTY = 'EMPTY',
  ERROR = 'ERROR',
}

export type ListState<T> =
  | { status: ListStatus.OK; items: T[] }
  | { status: ListStatus.EMPTY }
  | { status: ListStatus.ERROR; message: string };

export function toListState<T>(items: T[]): ListState<T> {
  return items.length === 0 ? { status: ListStatus.EMPTY } : { status: ListStatus.OK, items };
}
