import { rankTitle } from '../../home/utils/player';
import { CoinIcon } from '../../shop/components/CoinIcon';
import { FramedAvatar } from '../../shop/components/FramedAvatar';
import { SkinAvatar } from '../../shop/components/SkinAvatar';
import type {
  AnswerReviewItem,
  BattleResult,
  PlayerState,
} from '../../../types/game';
import { AnswerReview } from './AnswerReview';
import {
  BigScore,
  Block,
  BlockTitle,
  BrainEmoji,
  BrainGlow,
  BrainStage,
  ChestHint,
  CompareIcon,
  CompareLabel,
  CompareRival,
  CompareRow,
  CompareYou,
  FighterAvatar,
  FighterCard,
  FighterName,
  FighterRank,
  FighterScore,
  LevelBadge,
  LevelFill,
  LevelMeta,
  LevelRow,
  LevelTrack,
  LevelXp,
  RewardChip,
  RewardRow,
  ScoreBoard,
  ScoreCenter,
  ScoreHeadline,
  Spark,
  VictoryActions,
  VictoryHero,
  VictoryHomeBtn,
  VictoryRetryBtn,
  VictorySubtitle,
  VictoryTitle,
  VictoryWrap,
  VsBadge,
  VsRow,
} from '../styled-components/Victory.styles';

interface VictoryScreenProps {
  player: PlayerState;
  result: BattleResult;
  rivalScore: number;
  rivalName: string;
  rivalSkinId?: string;
  rivalCorrect: number;
  rivalMaxStreak: number;
  answerTimeSec: number;
  rivalAvgTimeSec: number;
  winStreak: number;
  answers?: AnswerReviewItem[];
  onHome: () => void;
  onRetry: () => void;
}

export function VictoryScreen({
  player,
  result,
  rivalScore,
  rivalName,
  rivalSkinId = 'novice',
  rivalCorrect,
  rivalMaxStreak,
  answerTimeSec,
  rivalAvgTimeSec,
  winStreak,
  answers = result.answers ?? [],
  onHome,
  onRetry,
}: VictoryScreenProps) {
  const avgTime = Math.max(
    1,
    Math.round(answerTimeSec / Math.max(1, result.total)),
  );
  const smarterThan = Math.min(
    99,
    70 + result.correct * 3 + Math.min(10, result.maxStreak),
  );
  const xpPct = (player.xp / player.xpToNext) * 100;
  const toNext = Math.max(0, player.xpToNext - player.xp);
  const displayRivalScore = Math.min(
    rivalScore,
    Math.max(0, result.score - 10),
  );

  return (
    <VictoryWrap>
      <VictoryHero>
        <VictoryTitle>ПЕРЕМОГА!</VictoryTitle>
        <VictorySubtitle>
          ТИ РОЗУМНІШИЙ ЗА <strong>{smarterThan}%</strong> ГРАВЦІВ!
        </VictorySubtitle>
      </VictoryHero>

      <BrainStage>
        <BrainGlow />
        <Spark $x="16%" $y="24%" $delay="0s" />
        <Spark $x="80%" $y="20%" $delay="0.35s" />
        <Spark $x="20%" $y="70%" $delay="0.7s" />
        <Spark $x="76%" $y="66%" $delay="1s" />
        <BrainEmoji>🧠👑</BrainEmoji>
      </BrainStage>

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

      <ScoreBoard>
        <ScoreHeadline>
          <BigScore $tone="you">{result.correct}</BigScore>
          <ScoreCenter>
            <div className="label">РАХУНОК</div>
            <div className="hint">ВІРНИХ ВІДПОВІДЕЙ</div>
          </ScoreCenter>
          <BigScore $tone="rival">{rivalCorrect}</BigScore>
        </ScoreHeadline>

        <CompareRow>
          <CompareIcon>🎯</CompareIcon>
          <CompareLabel>Правильні</CompareLabel>
          <CompareYou>{result.correct}</CompareYou>
          <CompareRival>{rivalCorrect}</CompareRival>
        </CompareRow>
        <CompareRow>
          <CompareIcon>🔥</CompareIcon>
          <CompareLabel>Макс. серія</CompareLabel>
          <CompareYou>{result.maxStreak}</CompareYou>
          <CompareRival>{rivalMaxStreak}</CompareRival>
        </CompareRow>
        <CompareRow>
          <CompareIcon>⏱</CompareIcon>
          <CompareLabel>Середній час</CompareLabel>
          <CompareYou>{avgTime} сек</CompareYou>
          <CompareRival>{rivalAvgTimeSec} сек</CompareRival>
        </CompareRow>
      </ScoreBoard>

      <Block>
        <BlockTitle>НАГОРОДА</BlockTitle>
        <RewardRow>
          <RewardChip $tone="xp">⬡ +{result.xpGained} XP</RewardChip>
          <RewardChip $tone="streak">
            <CoinIcon size={16} /> +{result.coinsGained} монет
          </RewardChip>
        </RewardRow>
        <RewardRow>
          <RewardChip $tone="streak">🔥 Серія {winStreak}</RewardChip>
        </RewardRow>
      </Block>

      <Block>
        <LevelRow>
          <LevelBadge>{player.level}</LevelBadge>
          <LevelMeta>
            <div className="title">РІВЕНЬ</div>
            <LevelTrack>
              <LevelFill $pct={xpPct} />
            </LevelTrack>
            <LevelXp>
              {player.xp} / {player.xpToNext} XP
            </LevelXp>
          </LevelMeta>
          <ChestHint>
            <span className="icon">🎁</span>
            До наступної нагороди {toNext} XP
          </ChestHint>
        </LevelRow>
      </Block>

      <AnswerReview answers={answers} />

      <VictoryActions>
        <VictoryHomeBtn type="button" onClick={onHome}>
          ⌂ ДО ГОЛОВНОЇ СТОРІНКИ
        </VictoryHomeBtn>
        <VictoryRetryBtn type="button" onClick={onRetry}>
          ↻ ГРАТИ ЩЕ РАЗ
        </VictoryRetryBtn>
      </VictoryActions>
    </VictoryWrap>
  );
}

export default VictoryScreen;
