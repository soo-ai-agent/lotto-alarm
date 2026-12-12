/**
 * 실제 용지 QR 과 같은 내용을 담은 QR 이미지를 만들고, 카메라에 물릴 y4m 영상으로 바꾼다.
 * Chromium 을 --use-file-for-fake-video-capture 로 띄우면 이 영상이 카메라 화면이 되고,
 * 앱은 그 화면을 광학 인식한다.
 *
 * y4m 은 헤더 + (FRAME + Y·U·V 평면) 이 전부라 직접 쓴다 — 변환 도구가 필요 없다.
 */
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');
const { PNG } = require('pngjs');

const WIDTH = 640;
const HEIGHT = 480;
const QR_SIZE = 360;
const FRAME_COUNT = 3;
const NEUTRAL_CHROMA = 128;

/** 흰 바탕 가운데에 QR 을 놓은 회색조 프레임(Y 평면) */
function toScene(qrPng) {
  const luma = Buffer.alloc(WIDTH * HEIGHT, 235);
  const offsetX = Math.floor((WIDTH - qrPng.width) / 2);
  const offsetY = Math.floor((HEIGHT - qrPng.height) / 2);

  for (let y = 0; y < qrPng.height; y += 1) {
    for (let x = 0; x < qrPng.width; x += 1) {
      const source = (y * qrPng.width + x) * 4;
      // QR 은 흑백이라 R 채널만 봐도 충분하다
      luma[(offsetY + y) * WIDTH + offsetX + x] = qrPng.data[source];
    }
  }
  return luma;
}

function toY4m(luma) {
  const header = Buffer.from(`YUV4MPEG2 W${WIDTH} H${HEIGHT} F15:1 Ip A1:1 C420mpeg2\n`);
  const chroma = Buffer.alloc((WIDTH / 2) * (HEIGHT / 2), NEUTRAL_CHROMA);
  const frames = [];
  for (let index = 0; index < FRAME_COUNT; index += 1) {
    frames.push(Buffer.from('FRAME\n'), luma, chroma, chroma);
  }
  return Buffer.concat([header, ...frames]);
}

async function makeQrVideo(payload, outputDir) {
  fs.mkdirSync(outputDir, { recursive: true });
  const pngPath = path.join(outputDir, 'ticket-qr.png');
  const y4mPath = path.join(outputDir, 'ticket-qr.y4m');

  await QRCode.toFile(pngPath, payload, { width: QR_SIZE, margin: 2, errorCorrectionLevel: 'M' });
  const qrPng = PNG.sync.read(fs.readFileSync(pngPath));
  fs.writeFileSync(y4mPath, toY4m(toScene(qrPng)));

  return { pngPath, y4mPath };
}

module.exports = { makeQrVideo };

if (require.main === module) {
  makeQrVideo(process.argv[2], path.resolve(__dirname))
    .then((files) => console.log(files.y4mPath))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
