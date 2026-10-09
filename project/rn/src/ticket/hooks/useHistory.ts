import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { loadTickets } from '../services/ticketService';
import { useDraws } from '../../draw/hooks/useDraws';
import { currentRound } from '../../common/lib/round';
import { ROUND_PAGE_SIZE } from '../lib/roundList';
import {
  countWithTicket, onlyWithTicket, toSections, type HistorySection, type SavedRecords,
} from '../lib/historySections';
import { HistoryFilter, HistoryLoadStatus } from '../enums/history';
import { ListStatus } from '../../common/enums/results';
import { toListState, type ListState } from '../../common/lib/listState';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import { HistoryMessages } from '../enums/messages';

export interface HistoryView {
  state: ListState<HistorySection>;
  emptyMessage: string;
  filter: HistoryFilter;
  withTicketCount: number;
  onChangeFilter: (filter: HistoryFilter) => void;
  onLoadMore: () => void;
  onBack: () => void;
}

type RecordsLoad =
  | { status: HistoryLoadStatus.LOADING }
  | { status: HistoryLoadStatus.FAILED }
  | { status: HistoryLoadStatus.LOADED; records: SavedRecords };

export function useHistory(): HistoryView {
  const navigation: StackNavigation = useNavigation();
  const [recordsLoad, setRecordsLoad] = useState<RecordsLoad>({ status: HistoryLoadStatus.LOADING });
  const [filter, setFilter] = useState(HistoryFilter.ALL);
  const [roundCount, setRoundCount] = useState(ROUND_PAGE_SIZE);
  const { loadDraws } = useDraws();

  useEffect(() => {
    let isActive: boolean = true;
    void (async () => {
      try {
        const [tickets, draws] = await Promise.all([loadTickets(), loadDraws()]);
        if (isActive) {
          setRecordsLoad({ status: HistoryLoadStatus.LOADED, records: { tickets, draws } });
        }
      } catch {
        if (isActive) {
          setRecordsLoad({ status: HistoryLoadStatus.FAILED });
        }
      }
    })();
    return () => {
      isActive = false;
    };
  }, [loadDraws]);

  // 이번 회차는 홈이 보여준다 — 그 앞 회차부터 싣는다
  const latestRound: number = currentRound() - 1;
  let sections: HistorySection[] = [];
  if (recordsLoad.status === HistoryLoadStatus.LOADED) {
    const openRound = (round: number): void => navigation.navigate(Route.CURRENT_TICKETS, { round });
    sections = toSections(recordsLoad.records, latestRound, roundCount, openRound);
  }
  let shownSections: HistorySection[] = sections;
  if (filter === HistoryFilter.WITH_TICKET) {
    shownSections = onlyWithTicket(sections);
  }
  let state: ListState<HistorySection>;
  if (recordsLoad.status === HistoryLoadStatus.FAILED) {
    state = { status: ListStatus.ERROR, message: HistoryMessages.LOAD_FAILED };
  } else {
    state = toListState(shownSections);
  }
  let emptyMessage: string = HistoryMessages.EMPTY;
  if (filter === HistoryFilter.WITH_TICKET) {
    emptyMessage = HistoryMessages.EMPTY_WITH_TICKET;
  }
  const canLoadMore: boolean = filter === HistoryFilter.ALL && roundCount < latestRound;
  return {
    state,
    emptyMessage,
    filter,
    withTicketCount: countWithTicket(sections),
    onChangeFilter: setFilter,
    onLoadMore: () => {
      if (canLoadMore) {
        setRoundCount(roundCount + ROUND_PAGE_SIZE);
      }
    },
    onBack: () => navigation.goBack(),
  };
}
