import React from 'react';
import { View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { adUnits } from './adConfig';
import { adBannerStyles } from './AdBanner.styles';
import { useStyles } from '../common/design/useStyles';

export function AdBanner(): React.ReactElement {
  const styles = useStyles(adBannerStyles);
  return (
    <View style={styles.slot}>
      <BannerAd
        unitId={adUnits.banner}
        size={BannerAdSize.LARGE_ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
      />
    </View>
  );
}
