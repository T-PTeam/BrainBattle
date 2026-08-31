import { useEffect, useMemo, useState } from 'react';
import { usePlayer } from '../../../context/PlayerContext';
import { CoinsBalance } from '../../shop/components/CoinIcon';
import {
  EmptyHint,
  List,
  PageSubtitle,
  PageTitle,
} from '../../shared/styled-components/Secondary.styles';
import {
  ClaimBtn,
  DoneTag,
  QuestBarFill,
  QuestBarTrack,
  QuestCard,
  QuestHint,
  QuestMeta,
  QuestReward,
  QuestTitle,
  QuestTop,
  RefreshLabel,
  RefreshTimer,
  RefreshValue,
} from '../styled-components/Quests.styles';
import {
  formatQuestCountdown,
  msUntilQuestRefresh,
} from '../utils/questPeriod';
import { metricValue, questsCatalog, type QuestDef } from '../utils/quests';

export function QuestsPage() {
  const { player, claimQuest, syncQuestsPeriod } = usePlayer();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    syncQuestsPeriod();
  }, [syncQuestsPeriod]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const leftMs = msUntilQuestRefresh(player.questsPeriodStart, now);
  const countdown = formatQuestCountdown(leftMs);

  useEffect(() => {
    if (leftMs <= 0) {
      syncQuestsPeriod();
    }
  }, [leftMs, syncQuestsPeriod]);

  const rows = useMemo(() => {
    return [...questsCatalog].sort((a, b) => {
      const aClaimed = player.claimedQuests.includes(a.id);
      const bClaimed = player.claimedQuests.includes(b.id);
      if (aClaimed !== bClaimed) return aClaimed ? 1 : -1;
      const aVal = metricValue(player.questProgress, a.metric, player);
      const bVal = metricValue(player.questProgress, b.metric, player);
      const aReady = !aClaimed && aVal >= a.target;
      const bReady = !bClaimed && bVal >= b.target;
      if (aReady !== bReady) return aReady ? -1 : 1;
      return a.reward - b.reward;
    });
  }, [player]);

  const handleClaim = (quest: QuestDef) => {
    const message = claimQuest(quest.id);
    window.alert(message);
  };

  return (
    <>
      <PageTitle>Квести</PageTitle>
      <PageSubtitle>
        Виконуй завдання й забирай монети: 200, 300, 400 і більше.
      </PageSubtitle>
      <RefreshTimer>
        <RefreshLabel>Оновлення квестів раз на 2 дні. Залишилось:</RefreshLabel>
        <RefreshValue>{countdown}</RefreshValue>
      </RefreshTimer>
      <EmptyHint>
        Баланс: <CoinsBalance amount={player.coins} iconSize={14} />
      </EmptyHint>
      <List>
        {rows.map((quest) => {
          const current = metricValue(
            player.questProgress,
            quest.metric,
            player,
          );
          const claimed = player.claimedQuests.includes(quest.id);
          const ready = !claimed && current >= quest.target;
          const pct = (Math.min(current, quest.target) / quest.target) * 100;
          return (
            <QuestCard key={quest.id} $ready={ready} $done={claimed}>
              <QuestTop>
                <div>
                  <QuestTitle>{quest.title}</QuestTitle>
                  <QuestHint>{quest.hint}</QuestHint>
                </div>
                <QuestReward>+{quest.reward}</QuestReward>
              </QuestTop>
              <QuestBarTrack>
                <QuestBarFill $pct={pct} />
              </QuestBarTrack>
              <QuestMeta>
                <span>
                  {Math.min(current, quest.target)} / {quest.target}
                </span>
                <span>
                  {claimed ? 'Забрано' : ready ? 'Готово' : 'В процесі'}
                </span>
              </QuestMeta>
              {claimed ? (
                <DoneTag>Нагороду отримано</DoneTag>
              ) : (
                <ClaimBtn
                  type="button"
                  disabled={!ready}
                  onClick={() => handleClaim(quest)}
                >
                  Забрати нагороду
                </ClaimBtn>
              )}
            </QuestCard>
          );
        })}
      </List>
    </>
  );
}
