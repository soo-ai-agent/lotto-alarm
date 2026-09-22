import React from 'react';
import { View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { adUnits } from './adConfig';
import { adBannerStyles } from './AdBanner.styles';
import { useTheme } from '../common/design/useTheme';

export function AdBanner(): React.ReactElement {
  const styles = adBannerStyles(useTheme());
  return (
    <View style={styles.slot}>
      <BannerAd
        unitId={adUnits.banner}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
      />
    </View>
  );
}
