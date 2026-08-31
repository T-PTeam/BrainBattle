import { useMemo } from 'react';
import { usePlayer } from '../../../context/PlayerContext';
import {
  AchieveChip,
  AchieveList,
  List,
  ListCard,
  ListName,
  ListValue,
  PageSubtitle,
  PageTitle,
  RankNum,
} from '../../shared/styled-components/Secondary.styles';

const bots = [
  { name: 'NeoMind', rating: 1480 },
  { name: 'QuizFox', rating: 1320 },
  { name: 'LogicKnight', rating: 1210 },
  { name: 'PixelSage', rating: 1105 },
  { name: 'SparkBrain', rating: 1040 },
];

const achievementNames: Record<string, string> = {
  'first-win': 'Перша перемога',
  'ten-wins': '10 перемог',
  'streak-5': 'Серія 5',
  'combo-king': 'Комбо-король',
};

export function RatingPage() {
  const { player } = usePlayer();

  const board = useMemo(() => {
    const rows = [...bots, { name: player.name, rating: player.rating }];
    return rows.sort((a, b) => b.rating - a.rating);
  }, [player.name, player.rating]);

  return (
    <>
      <PageTitle>Рейтинг сезону</PageTitle>
      <PageSubtitle>
        Твій найкращий рахунок у Битві дня: {player.dailyBest || '—'}
      </PageSubtitle>
      <List>
        {board.map((row, i) => (
          <ListCard key={row.name}>
            <RankNum>#{i + 1}</RankNum>
            <ListName>
              {row.name}
              {row.name === player.name ? (
                <span>Це ти</span>
              ) : (
                <span>Гравець</span>
              )}
            </ListName>
            <ListValue>{row.rating}</ListValue>
          </ListCard>
        ))}
      </List>

      <PageTitle $spaced>Досягнення</PageTitle>
      <AchieveList>
        {player.achievements.length === 0 ? (
          <AchieveChip>Поки порожньо — перемагай!</AchieveChip>
        ) : (
          player.achievements.map((id) => (
            <AchieveChip key={id}>{achievementNames[id] ?? id}</AchieveChip>
          ))
        )}
      </AchieveList>
    </>
  );
}
