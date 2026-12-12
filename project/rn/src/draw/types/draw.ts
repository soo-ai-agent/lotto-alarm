export interface Lt645DrawItem {
  ltEpsd: number;
  ltRflYmd: number;
  tm1WnNo: number;
  tm2WnNo: number;
  tm3WnNo: number;
  tm4WnNo: number;
  tm5WnNo: number;
  tm6WnNo: number;
  bnsWnNo: number;
  rnk1WnAmt: number;
  rnk2WnAmt: number;
  rnk3WnAmt: number;
  rnk4WnAmt: number;
  rnk5WnAmt: number;
  rnk1WnNope: number;
  rnk2WnNope: number;
  rnk3WnNope: number;
  rnk4WnNope: number;
  rnk5WnNope: number;
}

export interface Lt645Response {
  data: { list: Lt645DrawItem[] };
}
