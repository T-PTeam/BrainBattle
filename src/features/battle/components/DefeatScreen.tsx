import { rankTitle } from '../../home/utils/player';
import { FramedAvatar } from '../../shop/components/FramedAvatar';
import { SkinAvatar } from '../../shop/components/SkinAvatar';
import type {
  AnswerReviewItem,
  BattleResult,
  PlayerState,
} from '../../../types/game';
import { AnswerReview } from './AnswerReview';
import {
  Block,
  BlockTitle,
  DefeatActions,
  DefeatBolt,
  DefeatEncourage,
  DefeatFailText,
  DefeatHero,
  DefeatHomeBtn,
  DefeatRetryBtn,
  DefeatTitle,
  DefeatWrap,
  FighterAvatar,
  FighterCard,
  FighterName,
  FighterRank,
  FighterScore,
  MotivateBanner,
  RewardChip,
  RewardRow,
  Shard,
  SkullEmoji,
  SkullGlow,
  SkullStage,
  StatLeft,
  StatRow,
  StatValue,
  VsBadge,
  VsRow,
} from '../styled-components/Defeat.styles';

interface DefeatScreenProps {
  player: PlayerState;
  result: BattleResult;
  rivalScore: number;
  rivalName: string;
  rivalSkinId?: string;
  answerTimeSec: number;
  brokenStreak: number;
  answers?: AnswerReviewItem[];
  onHome: () => void;
  onRetry: () => void;
}

export function DefeatScreen({
  player,
  result,
  rivalScore,
  rivalName,
  rivalSkinId = 'novice',
  answerTimeSec,
  brokenStreak,
  answers = result.answers ?? [],
  onHome,
  onRetry,
}: DefeatScreenProps) {
  const displayRivalScore = Math.max(rivalScore, result.score + 20);

  return (
    <DefeatWrap>
      <DefeatHero>
        <DefeatBolt>⚡</DefeatBolt>
        <DefeatTitle>ПОРАЗКА</DefeatTitle>
        <DefeatFailText>Цього разу не вийшло перемогти</DefeatFailText>
        <DefeatEncourage>Не здавайся! Ти станеш кращим!</DefeatEncourage>
      </DefeatHero>

      <SkullStage>
        <SkullGlow />
        <Shard $x="18%" $y="22%" $delay="0s" />
        <Shard $x="78%" $y="18%" $delay="0.4s" />
        <Shard $x="22%" $y="68%" $delay="0.8s" />
        <Shard $x="74%" $y="62%" $delay="1.1s" />
        <SkullEmoji>💀</SkullEmoji>
      </SkullStage>

      <VsRow>
        <FighterCard $tone="you">
          <FighterAvatar $tone="you">
            <FramedAvatar
              skinId={player.equippedSkinId}
              frameId={player.equippedFrameId}
              size={48}
            />
          </FighterAvatar>
          <FighterName>{player.name}</FighterName>
          <FighterRank $tone="you">{rankTitle(player.level)}</FighterRank>
          <FighterScore>🏆 {result.score}</FighterScore>
        </FighterCard>
        <VsBadge>VS</VsBadge>
        <FighterCard $tone="rival">
          <FighterAvatar $tone="rival">
            <SkinAvatar skinId={rivalSkinId} size={52} />
          </FighterAvatar>
          <FighterName>{rivalName}</FighterName>
          <FighterRank $tone="rival">Знавець</FighterRank>
          <FighterScore>🏆 {displayRivalScore}</FighterScore>
        </FighterCard>
      </VsRow>

      <Block>
        <BlockTitle>Твій результат</BlockTitle>
        <StatRow>
          <StatLeft>🎯 Правильні відповіді</StatLeft>
          <StatValue>
            {result.correct} / {result.total}
          </StatValue>
        </StatRow>
        <StatRow>
          <StatLeft>⏱ Час відповіді</StatLeft>
          <StatValue>{answerTimeSec} сек</StatValue>
        </StatRow>
        <StatRow>
          <StatLeft>⭐ Зароблено XP</StatLeft>
          <StatValue $accent>+{result.xpGained}</StatValue>
        </StatRow>
      </Block>

      <Block>
        <BlockTitle>Нагорода за гру</BlockTitle>
        <RewardRow>
          <RewardChip $tone="xp">⬡ +{result.xpGained}</RewardChip>
          <RewardChip $tone="streak">
            🔥 Серія перервана {brokenStreak}
          </RewardChip>
        </RewardRow>
      </Block>

      <MotivateBanner>
        <span className="icon">🧠</span>
        Поразки роблять тебе сильнішим! Аналізуй, тренуйся і перемагай!
      </MotivateBanner>

      <AnswerReview answers={answers} />

      <DefeatActions>
        <DefeatHomeBtn type="button" onClick={onHome}>
          ⌂ До головної сторінки
        </DefeatHomeBtn>
        <DefeatRetryBtn type="button" onClick={onRetry}>
          ↻ Спробувати ще раз
        </DefeatRetryBtn>
      </DefeatActions>
    </DefeatWrap>
  );
}
