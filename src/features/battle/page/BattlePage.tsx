import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AppShell,
  FullPage,
} from '../../../components/layout/styled-components/Layout.styles';
import { usePlayer } from '../../../context/PlayerContext';
import type {
  AnswerReviewItem,
  BattleResult,
  GameMode,
  Question,
} from '../../../types/game';
import { rollWinCoins } from '../../home/utils/player';
import { SkinAvatar } from '../../shop/components/SkinAvatar';
import { DefeatScreen } from '../components/DefeatScreen';
import { MatchmakingScreen } from '../components/MatchmakingScreen';
import { VersusLobbyScreen } from '../components/VersusLobbyScreen';
import { VictoryScreen } from '../components/VictoryScreen';
import {
  BackBtn,
  BattleTop,
  BattleWrap,
  BigTimer,
  CategoryTag,
  ModeBadge,
  Multiplier,
  OptionBtn,
  OptionsList,
  ProgressRow,
  QuestionCard,
  QuestionText,
  RivalBar,
  RivalRight,
  ScoreChip,
  TimerBar,
  TimerFill,
  TournamentBoard,
  TournamentPlayer,
} from '../styled-components/Battle.styles';
import {
  botScoreForQuestion,
  buildRound,
  calcPoints,
  categoryLabels,
  modeLabels,
} from '../utils/battleLogic';
import type { OnlineRival } from '../utils/onlinePlayers';
import { QUESTION_TIME_LIMIT } from '../utils/questions';

const validModes: GameMode[] = [
  'quick',
  'versus',
  'tournament',
  'duel',
  'series',
  'daily',
];

const COMPUTER_RIVAL: OnlineRival = {
  name: 'Компʼютер',
  emoji: '🤖',
  skinId: 'novice',
  level: 1,
  rating: 1000,
  city: 'AI',
};

export function BattlePage() {
  const { mode: modeParam } = useParams();
  const mode = (
    validModes.includes(modeParam as GameMode) ? modeParam : 'quick'
  ) as GameMode;
  const navigate = useNavigate();

  if (mode === 'versus') {
    return (
      <AppShell>
        <FullPage>
          <BattleWrap>
            <VersusLobbyScreen onCancel={() => navigate('/')} />
          </BattleWrap>
        </FullPage>
      </AppShell>
    );
  }

  return <StandardBattlePage mode={mode} />;
}

function StandardBattlePage({ mode }: { mode: GameMode }) {
  const navigate = useNavigate();
  const { player, finishBattle } = usePlayer();
  const isComputer = mode === 'duel';
  const isOnlineQuick = mode === 'quick';

  const [questions] = useState<Question[]>(() =>
    buildRound(mode, 1, player.rating),
  );
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [rivalScore, setRivalScore] = useState(0);
  const [rivalBScore, setRivalBScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(
    questions[0]?.timeLimit ?? QUESTION_TIME_LIMIT,
  );
  const [locked, setLocked] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [result, setResult] = useState<BattleResult | null>(null);
  const [resultSaved, setResultSaved] = useState(false);
  const [answerTimeSec, setAnswerTimeSec] = useState(0);
  const [brokenStreak] = useState(player.streak);
  const [rivalCorrect, setRivalCorrect] = useState(0);
  const [rivalStreak, setRivalStreak] = useState(0);
  const [rivalMaxStreak, setRivalMaxStreak] = useState(0);
  const [searching, setSearching] = useState(!isComputer);
  const [rivals, setRivals] = useState<OnlineRival[]>(
    isComputer ? [COMPUTER_RIVAL] : [],
  );
  const [answers, setAnswers] = useState<AnswerReviewItem[]>([]);

  const timerRef = useRef<number | null>(null);
  const questionStartedAt = useRef(Date.now());
  const question = questions[index];
  const isTournament = mode === 'tournament';
  const hasRival = true;
  const yourSkinId = player.equippedSkinId;
  const rivalName = rivals[0]?.name ?? (isComputer ? 'Компʼютер' : 'Бот');
  const matchNeeded = isTournament ? 2 : 1;

  const seriesMult = useMemo(
    () => (mode === 'series' ? Math.min(5, 1 + streak * 0.5) : 1),
    [mode, streak],
  );

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const endBattle = useCallback(
    (
      finalScore: number,
      finalCorrect: number,
      finalMaxStreak: number,
      rivalA: number,
      rivalB: number,
      finalAnswers: AnswerReviewItem[],
    ) => {
      const won = isTournament
        ? finalScore >= rivalA && finalScore >= rivalB
        : finalScore >= rivalA;

      const xpGained = won
        ? 40 +
          finalCorrect * 15 +
          50 +
          (mode === 'daily' ? 30 : 0) +
          (isTournament ? 60 : 0)
        : 20 + finalCorrect * 3;

      const coinsGained = won ? rollWinCoins(player.rating) : 0;

      const battleResult: BattleResult = {
        mode,
        score: finalScore,
        correct: finalCorrect,
        total: questions.length,
        maxStreak: finalMaxStreak,
        won,
        xpGained,
        coinsGained,
        answers: finalAnswers,
      };

      if (!resultSaved) {
        finishBattle(battleResult);
        setResultSaved(true);
      }
      setResult(battleResult);
      setFinished(true);
    },
    [
      finishBattle,
      isTournament,
      mode,
      player.rating,
      questions.length,
      resultSaved,
    ],
  );

  const goNext = useCallback(
    (
      nextScore: number,
      nextCorrect: number,
      nextMaxStreak: number,
      nextRivalA: number,
      nextRivalB: number,
      nextAnswers: AnswerReviewItem[],
    ) => {
      const isLast = index >= questions.length - 1;
      if (!isLast) {
        const nextIndex = index + 1;
        setIndex(nextIndex);
        setSelected(null);
        setLocked(false);
        setTimeLeft(questions[nextIndex].timeLimit);
        questionStartedAt.current = Date.now();
        return;
      }

      endBattle(
        nextScore,
        nextCorrect,
        nextMaxStreak,
        nextRivalA,
        nextRivalB,
        nextAnswers,
      );
    },
    [endBattle, index, questions],
  );

  const resolveAnswer = useCallback(
    (optionIndex: number | null) => {
      if (!question || locked) return;
      setLocked(true);
      clearTimer();

      const spent = Math.max(
        1,
        Math.round((Date.now() - questionStartedAt.current) / 1000),
      );
      setAnswerTimeSec((prev) => prev + spent);

      const isCorrect =
        optionIndex !== null && optionIndex === question.correctIndex;
      setSelected(optionIndex);

      const reviewItem: AnswerReviewItem = {
        questionId: question.id,
        text: question.text,
        options: question.options,
        selectedIndex: optionIndex,
        correctIndex: question.correctIndex,
        correct: isCorrect,
      };
      const nextAnswers = [...answers, reviewItem];
      setAnswers(nextAnswers);

      let nextScore = score;
      let nextCorrect = correctCount;
      let nextStreak = streak;
      let nextMax = maxStreak;
      let nextRivalA = rivalScore;
      let nextRivalB = rivalBScore;
      let nextRivalCorrect = rivalCorrect;
      let nextRivalStreak = rivalStreak;
      let nextRivalMax = rivalMaxStreak;

      if (isCorrect) {
        nextStreak = streak + 1;
        nextMax = Math.max(maxStreak, nextStreak);
        nextCorrect = correctCount + 1;
        nextScore =
          score + calcPoints(mode, timeLeft, question.timeLimit, streak);
        setStreak(nextStreak);
        setMaxStreak(nextMax);
        setCorrectCount(nextCorrect);
        setScore(nextScore);
      } else {
        nextStreak = 0;
        setStreak(0);
      }

      if (hasRival) {
        const botA = botScoreForQuestion(question.timeLimit);
        if (botA.correct) {
          nextRivalA = rivalScore + botA.points;
          nextRivalCorrect = rivalCorrect + 1;
          nextRivalStreak = rivalStreak + 1;
          nextRivalMax = Math.max(rivalMaxStreak, nextRivalStreak);
          setRivalScore(nextRivalA);
          setRivalCorrect(nextRivalCorrect);
          setRivalStreak(nextRivalStreak);
          setRivalMaxStreak(nextRivalMax);
        } else {
          nextRivalStreak = 0;
          setRivalStreak(0);
        }

        if (isTournament) {
          const botB = botScoreForQuestion(question.timeLimit);
          if (botB.correct) {
            nextRivalB = rivalBScore + botB.points;
            setRivalBScore(nextRivalB);
          }
        }
      }

      window.setTimeout(() => {
        goNext(
          nextScore,
          nextCorrect,
          nextMax,
          nextRivalA,
          nextRivalB,
          nextAnswers,
        );
      }, 850);
    },
    [
      answers,
      correctCount,
      goNext,
      hasRival,
      isTournament,
      locked,
      maxStreak,
      mode,
      question,
      rivalBScore,
      rivalCorrect,
      rivalMaxStreak,
      rivalScore,
      rivalStreak,
      score,
      streak,
      timeLeft,
    ],
  );

  useEffect(() => {
    if (searching || finished || locked || !question) return;
    clearTimer();
    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          resolveAnswer(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return clearTimer;
  }, [finished, index, locked, question, resolveAnswer, searching]);

  if (!question && !finished) {
    return null;
  }

  const timerPct = question ? (timeLeft / question.timeLimit) * 100 : 0;
  const danger = timeLeft <= 3;
  const topRivalScore = Math.max(rivalScore, rivalBScore);
  const topRivalName =
    rivalBScore > rivalScore
      ? (rivals[1]?.name ?? rivalName)
      : (rivals[0]?.name ?? rivalName);
  const leadScore = Math.max(score, rivalScore, rivalBScore);

  return (
    <AppShell>
      <FullPage>
        <BattleWrap>
          {searching ? (
            <MatchmakingScreen
              needed={matchNeeded}
              youName={player.name}
              youEmoji={yourSkinId}
              youLevel={player.level}
              youRating={player.rating}
              mode={mode}
              realOnline={isOnlineQuick}
              onCancel={() => navigate('/')}
              onReady={(found) => {
                setRivals(found);
                setSearching(false);
                questionStartedAt.current = Date.now();
              }}
            />
          ) : (
            <>
              {!finished && (
                <BattleTop>
                  <BackBtn
                    type="button"
                    onClick={() => navigate('/')}
                    aria-label="Назад"
                  >
                    ←
                  </BackBtn>
                  <ModeBadge>
                    {modeLabels[mode]}
                    {isTournament ? ' · 3 ГРАВЦІ' : ''}
                  </ModeBadge>
                  <ScoreChip>{score}</ScoreChip>
                </BattleTop>
              )}

              {finished && result && !result.won ? (
                <DefeatScreen
                  player={player}
                  result={result}
                  rivalScore={topRivalScore}
                  rivalName={topRivalName}
                  rivalSkinId={
                    rivalBScore > rivalScore
                      ? (rivals[1]?.skinId ?? rivals[0]?.skinId)
                      : rivals[0]?.skinId
                  }
                  answerTimeSec={answerTimeSec}
                  brokenStreak={brokenStreak}
                  answers={answers}
                  onHome={() => navigate('/')}
                  onRetry={() => navigate(0)}
                />
              ) : finished && result ? (
                <VictoryScreen
                  player={player}
                  result={result}
                  rivalScore={topRivalScore}
                  rivalName={topRivalName}
                  rivalSkinId={
                    rivalBScore > rivalScore
                      ? (rivals[1]?.skinId ?? rivals[0]?.skinId)
                      : rivals[0]?.skinId
                  }
                  rivalCorrect={Math.min(
                    rivalCorrect,
                    Math.max(0, result.correct - 1),
                  )}
                  rivalMaxStreak={Math.min(
                    rivalMaxStreak,
                    Math.max(0, result.maxStreak - 1),
                  )}
                  answerTimeSec={answerTimeSec}
                  rivalAvgTimeSec={Math.max(
                    2,
                    Math.round(answerTimeSec / Math.max(1, result.total)) + 4,
                  )}
                  winStreak={player.streak}
                  answers={answers}
                  onHome={() => navigate('/')}
                  onRetry={() => navigate(0)}
                />
              ) : (
                <>
                  {isTournament && rivals.length >= 2 ? (
                    <TournamentBoard>
                      <TournamentPlayer $you $lead={score === leadScore}>
                        <div className="emoji">
                          <SkinAvatar skinId={yourSkinId} size={40} />
                        </div>
                        <div className="name">{player.name}</div>
                        <div className="score">{score}</div>
                      </TournamentPlayer>
                      <TournamentPlayer
                        $lead={rivalScore === leadScore && score !== leadScore}
                      >
                        <div className="emoji">
                          <SkinAvatar skinId={rivals[0].skinId} size={40} />
                        </div>
                        <div className="name">{rivals[0].name}</div>
                        <div className="score">{rivalScore}</div>
                      </TournamentPlayer>
                      <TournamentPlayer
                        $lead={rivalBScore === leadScore && score !== leadScore}
                      >
                        <div className="emoji">
                          <SkinAvatar skinId={rivals[1].skinId} size={40} />
                        </div>
                        <div className="name">{rivals[1].name}</div>
                        <div className="score">{rivalBScore}</div>
                      </TournamentPlayer>
                    </TournamentBoard>
                  ) : (
                    hasRival && (
                      <RivalBar>
                        <span>
                          {player.name}: {score}
                        </span>
                        <span>VS</span>
                        <RivalRight>
                          {rivalName}: {rivalScore}
                        </RivalRight>
                      </RivalBar>
                    )
                  )}

                  <ProgressRow>
                    <span>
                      Питання {index + 1}/{questions.length}
                    </span>
                    <span>Серія ×{streak}</span>
                  </ProgressRow>

                  <BigTimer $danger={danger}>{timeLeft}</BigTimer>
                  <TimerBar>
                    <TimerFill $pct={timerPct} $danger={danger} />
                  </TimerBar>

                  {mode === 'series' && (
                    <Multiplier>МНОЖНИК ×{seriesMult.toFixed(1)}</Multiplier>
                  )}

                  <QuestionCard>
                    <CategoryTag>
                      {categoryLabels[question.category]}
                    </CategoryTag>
                    <QuestionText>{question.text}</QuestionText>
                  </QuestionCard>

                  <OptionsList>
                    {question.options.map((option, i) => {
                      let state: 'idle' | 'correct' | 'wrong' | 'muted' =
                        'idle';
                      if (locked && selected !== null) {
                        if (i === question.correctIndex) state = 'correct';
                        else if (i === selected) state = 'wrong';
                        else state = 'muted';
                      } else if (locked && selected === null) {
                        if (i === question.correctIndex) state = 'correct';
                        else state = 'muted';
                      }
                      return (
                        <OptionBtn
                          key={`${question.id}-${option}-${i}`}
                          type="button"
                          $state={state}
                          disabled={locked}
                          onClick={() => resolveAnswer(i)}
                        >
                          {option}
                        </OptionBtn>
                      );
                    })}
                  </OptionsList>
                </>
              )}
            </>
          )}
        </BattleWrap>
      </FullPage>
    </AppShell>
  );
}
