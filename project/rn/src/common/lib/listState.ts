import { ListStatus } from '../enums/results';

export type ListState<T> =
  | { status: ListStatus.OK; items: T[] }
  | { status: ListStatus.EMPTY }
  | { status: ListStatus.ERROR; message: string };

export function toListState<T>(items: T[]): ListState<T> {
  if (items.length === 0) {
    return { status: ListStatus.EMPTY };
  }
  return { status: ListStatus.OK, items };
}
