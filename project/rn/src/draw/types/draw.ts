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
}

export interface Lt645Response {
  data: { list: Lt645DrawItem[] };
}
