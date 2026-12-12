import React from 'react';
import { View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { adUnits } from './adConfig';
import { adBannerStyles } from './AdBanner.styles';
import { useAdBanner } from './useAdBanner';
import { useStyles } from '../common/design/useStyles';

/** 홈 맨 아래에 고정하는 배너 — 주요 버튼과 붙지 않게 위에 여백과 구분선을 둔다 */
export function AdBanner(): React.ReactElement | null {
  const styles = useStyles(adBannerStyles);
  const { hasFailed, onFailed } = useAdBanner();

  // 실패했거나 채울 광고가 없으면 자리를 접는다
  if (hasFailed) {
    return null;
  }
  return (
    <View style={styles.block}>
      <View style={styles.divider} />
      <View style={styles.slot}>
        <BannerAd
          unitId={adUnits.banner}
          size={BannerAdSize.LARGE_ANCHORED_ADAPTIVE_BANNER}
          requestOptions={{ requestNonPersonalizedAdsOnly: true }}
          onAdFailedToLoad={onFailed}
        />
      </View>
    </View>
  );
}
