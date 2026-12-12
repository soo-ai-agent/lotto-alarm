export interface OpenSourceLicense {
  name: string;
  version: string;
  license: string;
  text: string;
}

// 목록과 전문은 scripts/make-licenses.js 가 실제 번들에서 뽑아 만든다
export const OPEN_SOURCE_LICENSES: OpenSourceLicense[] = require('../../../assets/licenses.json');
