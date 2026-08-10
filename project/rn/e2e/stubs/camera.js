/**
 * 카메라는 브라우저에서 실물 용지를 비출 수 없다.
 * 미리보기는 어두운 면으로 대신하고, QR 인식만 window.__scanQr 로 주입한다.
 * 인식 이후의 경로(파싱·중복 판정·저장)는 전부 실제 코드가 처리한다.
 */
const React = require('react');
const { View } = require('react-native');

function CameraView({ style, onBarcodeScanned }) {
  React.useEffect(() => {
    window.__scanQr = (raw) => onBarcodeScanned && onBarcodeScanned({ data: raw });
    return () => {
      delete window.__scanQr;
    };
  }, [onBarcodeScanned]);

  return React.createElement(View, {
    style: [style, { backgroundColor: '#131519' }],
  });
}

function useCameraPermissions() {
  return [{ granted: true, canAskAgain: true, status: 'granted' }, async () => {}];
}

module.exports = { CameraView, useCameraPermissions };
