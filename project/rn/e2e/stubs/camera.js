/**
 * 웹에는 expo-camera 가 없어 대역을 쓴다. 다만 QR 인식은 흉내내지 않는다:
 * `window.__useRealCamera` 가 켜져 있으면 getUserMedia 로 실제 카메라 스트림을 받아
 * 프레임을 jsQR 로 디코딩한다 — 광학 인식까지 실제로 도는 경로다.
 * (E2E 에서는 Chromium 의 가짜 카메라에 QR 영상을 물린다)
 *
 * 스트림이 없을 때를 위해 `window.__scanQr(문자열)` 주입 경로도 함께 둔다.
 */
const React = require('react');
const { View } = require('react-native');
const jsQR = require('jsqr');

const DECODE_INTERVAL_MS = 200;

function useQrStream(onBarcodeScanned, canvasRef) {
  React.useEffect(() => {
    window.__scanQr = (raw) => onBarcodeScanned && onBarcodeScanned({ data: raw });
    if (!window.__useRealCamera) return () => delete window.__scanQr;

    const canvas = canvasRef.current;
    if (canvas === null) return () => delete window.__scanQr;

    // 미리보기 겸 디코딩 버퍼. headless 스크린샷에 video 는 검게 찍혀 canvas 로 그린다
    const video = document.createElement('video');
    video.muted = true;
    video.setAttribute('playsinline', '');
    const context = canvas.getContext('2d', { willReadFrequently: true });
    let timer = null;
    let stopped = false;

    const decode = () => {
      if (video.videoWidth === 0) return;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const frame = context.getImageData(0, 0, canvas.width, canvas.height);
      const found = jsQR(frame.data, frame.width, frame.height);
      if (found && onBarcodeScanned) onBarcodeScanned({ data: found.data });
    };

    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        if (stopped) return;
        video.srcObject = stream;
        return video.play();
      })
      .then(() => {
        if (!stopped) timer = setInterval(decode, DECODE_INTERVAL_MS);
      })
      .catch((error) => {
        window.__cameraError = String(error);
      });

    return () => {
      stopped = true;
      if (timer !== null) clearInterval(timer);
      const stream = video.srcObject;
      if (stream) stream.getTracks().forEach((track) => track.stop());
      delete window.__scanQr;
    };
  }, [onBarcodeScanned, canvasRef]);
}

/** 미리보기는 카메라가 보는 화면 그대로다 */
function CameraView({ style, onBarcodeScanned }) {
  const canvasRef = React.useRef(null);
  useQrStream(onBarcodeScanned, canvasRef);

  return React.createElement(
    View,
    { style: [style, { backgroundColor: '#131519', overflow: 'hidden' }] },
    React.createElement('canvas', {
      ref: canvasRef,
      style: { width: '100%', height: '100%', objectFit: 'contain' },
    }),
  );
}

function useCameraPermissions() {
  return [{ granted: true, canAskAgain: true, status: 'granted' }, async () => {}, async () => {}];
}

module.exports = { CameraView, useCameraPermissions };
