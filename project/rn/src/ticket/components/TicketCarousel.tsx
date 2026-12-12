import React from 'react';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { Rank } from '../../common/enums/lotto';
import { TicketCard } from './TicketCard';
import { ticketCarouselStyles } from './TicketCarousel.styles';
import type { RefObject } from 'react';
import type { PagerView } from '../../common/hooks/usePager';
import type { TicketCardView } from '../lib/ticketCards';

interface TicketCarouselProps {
  cards: TicketCardView[];
  selectedIndex: number;
  pagerRef: RefObject<ScrollView | null>;
  pager: PagerView;
  onAskDelete: (card: TicketCardView) => void;
  onOpenPayout: (rank: Rank) => void;
}

/** 용지가 여러 장이면 옆으로 끌어 넘긴다 — 다음 장이 오른쪽에 살짝 보이고 아래에 점 표시를 둔다 */
export function TicketCarousel({
  cards, selectedIndex, pagerRef, pager, onAskDelete, onOpenPayout,
}: TicketCarouselProps): React.ReactElement {
  const styles = useStyles(ticketCarouselStyles);
  const { width: windowWidth } = useWindowDimensions();
  const isSingle: boolean = cards.length === 1;

  const cardViews: React.ReactElement[] = [];
  const dots: React.ReactElement[] = [];
  for (const [index, card] of cards.entries()) {
    cardViews.push(
      <View key={card.id} style={styles.page(windowWidth, isSingle)}>
        <TicketCard card={card} onAskDelete={() => onAskDelete(card)} onOpenPayout={onOpenPayout} />
      </View>,
    );
    dots.push(<View key={card.id} style={styles.dot(index === selectedIndex)} />);
  }

  return (
    <View>
      <ScrollView
        ref={pagerRef}
        horizontal
        scrollEnabled={!isSingle}
        snapToInterval={pager.pageWidth}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        contentOffset={pager.initialOffset}
        onMomentumScrollEnd={pager.onMomentumScrollEnd}
        contentContainerStyle={styles.pages(isSingle)}
      >
        {cardViews}
      </ScrollView>
      {!isSingle && <View style={styles.dots} accessible={false}>{dots}</View>}
    </View>
  );
}
