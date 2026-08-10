import React from 'react';
import { View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { adUnits } from './adConfig';
import { useTheme } from '../design/useTheme';

export function AdBanner(): React.ReactElement {
  const theme = useTheme();
  return (
    <View style={{ backgroundColor: theme.band, alignItems: 'center', justifyContent: 'center', paddingVertical: 8 }}>
      <BannerAd
        unitId={adUnits.banner}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
      />
    </View>
  );
}
