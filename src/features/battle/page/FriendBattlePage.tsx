import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppShell,
  FullPage,
} from '../../../components/layout/styled-components/Layout.styles';
import { useFriendRoom } from '../../../context/FriendRoomContext';
import { usePlayer } from '../../../context/PlayerContext';
import type { AnswerReviewItem, BattleResult } from '../../../types/game';
import { rollWinCoins } from '../../home/utils/player';
import { SkinAvatar } from '../../shop/components/SkinAvatar';
import { DefeatScreen } from '../components/DefeatScreen';
import { VictoryScreen } from '../components/VictoryScreen';
import {
  BackBtn,
  BattleTop,
  BattleWrap,
  BigTimer,
  CategoryTag,
  ModeBadge,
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
} from '../styled-components/Battle.styles';
import { calcPoints, categoryLabels } from '../utils/battleLogic';
import { QUESTION_TIME_LIMIT } from '../utils/questions';

export function FriendBattlePage() {
  const navigate = useNavigate();
  const { player, finishBattle } = usePlayer();
  const { questions, rival, status, sendMessage, subscribe, leaveRoom } =
    useFriendRoom();

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [rivalScore, setRivalScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [rivalCorrect, setRivalCorrect] = useState(0);
  const [rivalMaxStreak, setRivalMaxStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(
    questions?.[0]?.timeLimit ?? QUESTION_TIME_LIMIT,
  );
  const [locked, setLocked] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [rivalFinished, setRivalFinished] = useState(false);
  const [rivalFinal, setRivalFinal] = useState<{
    score: number;
    correct: number;
    maxStreak: number;
  } | null>(null);
  const [result, setResult] = useState<BattleResult | null>(null);
  const [answerTimeSec, setAnswerTimeSec] = useState(0);
  const [brokenStreak] = useState(player.streak);
  const [waitingRival, setWaitingRival] = useState(false);
  const [resultSaved, setResultSaved] = useState(false);
  const [answers, setAnswers] = useState<AnswerReviewItem[]>([]);

  const timerRef = useRef<number | null>(null);
  const questionStartedAt = useRef(Date.now());
  const myFinalRef = useRef<{
    score: number;
    correct: number;
    maxStreak: number;
  } | null>(null);

  const question = questions?.[index];
  const rivalName = rival?.name ?? 'Друг';

  useEffect(() => {
    if (!questions || status !== 'playing') {
      navigate('/');
    }
  }, [navigate, questions, status]);

  useEffect(() => {
    return subscribe((msg) => {
      if (msg.type === 'score') {
        setRivalScore(msg.score);
      }
      if (msg.type === 'finished') {
        setRivalScore(msg.score);
        setRivalCorrect(msg.correct);
        setRivalMaxStreak(msg.maxStreak);
        setRivalFinal({
          score: msg.score,
          correct: msg.correct,
          maxStreak: msg.maxStreak,
        });
        setRivalFinished(true);
      }
      if (msg.type === 'leave') {
        window.alert('Суперник вийшов із битви');
        leaveRoom();
        navigate('/');
      }
    });
  }, [leaveRoom, navigate, subscribe]);

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const showResult = useCallback(
    (
      myScore: number,
      myCorrect: number,
      myMaxStreak: number,
      theirScore: number,
      theirCorrect: number,
      theirMaxStreak: number,
      finalAnswers: AnswerReviewItem[],
    ) => {
      const won = myScore >= theirScore;
      const battleResult: BattleResult = {
        mode: 'versus',
        score: myScore,
        correct: myCorrect,
        total: questions?.length ?? 0,
        maxStreak: myMaxStreak,
        won,
        xpGained: won ? 55 + myCorrect * 15 : 20 + myCorrect * 3,
        coinsGained: won ? rollWinCoins(player.rating) : 0,
        answers: finalAnswers,
      };

      if (!resultSaved) {
        finishBattle(battleResult);
        setResultSaved(true);
      }

      setRivalScore(theirScore);
      setRivalCorrect(theirCorrect);
      setRivalMaxStreak(theirMaxStreak);
      setResult(battleResult);
      setFinished(true);
      setWaitingRival(false);
    },
    [finishBattle, player.rating, questions?.length, resultSaved],
  );

  useEffect(() => {
    if (!waitingRival || !rivalFinished || !rivalFinal || !myFinalRef.current) {
      return;
    }
    const mine = myFinalRef.current;
    showResult(
      mine.score,
      mine.correct,
      mine.maxStreak,
      rivalFinal.score,
      rivalFinal.correct,
      rivalFinal.maxStreak,
      answers,
    );
  }, [answers, rivalFinal, rivalFinished, showResult, waitingRival]);

  const endMine = useCallback(
    (
      finalScore: number,
      finalCorrect: number,
      finalMaxStreak: number,
      finalAnswers: AnswerReviewItem[],
    ) => {
      myFinalRef.current = {
        score: finalScore,
        correct: finalCorrect,
        maxStreak: finalMaxStreak,
      };
      sendMessage({
        type: 'finished',
        score: finalScore,
        correct: finalCorrect,
        maxStreak: finalMaxStreak,
      });

      if (rivalFinished && rivalFinal) {
        showResult(
          finalScore,
          finalCorrect,
          finalMaxStreak,
          rivalFinal.score,
          rivalFinal.correct,
          rivalFinal.maxStreak,
          finalAnswers,
        );
      } else {
        setWaitingRival(true);
      }
    },
    [rivalFinal, rivalFinished, sendMessage, showResult],
  );

  const goNext = useCallback(
    (
      nextScore: number,
      nextCorrect: number,
      nextMaxStreak: number,
      nextAnswers: AnswerReviewItem[],
    ) => {
      if (!questions) return;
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
      endMine(nextScore, nextCorrect, nextMaxStreak, nextAnswers);
    },
    [endMine, index, questions],
  );

  const resolveAnswer = useCallback(
    (optionIndex: number | null) => {
      if (!question || locked || !questions) return;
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

      if (isCorrect) {
        nextStreak = streak + 1;
        nextMax = Math.max(maxStreak, nextStreak);
        nextCorrect = correctCount + 1;
        nextScore =
          score + calcPoints('versus', timeLeft, question.timeLimit, streak);
        setStreak(nextStreak);
        setMaxStreak(nextMax);
        setCorrectCount(nextCorrect);
        setScore(nextScore);
      } else {
        nextStreak = 0;
        setStreak(0);
      }

      sendMessage({
        type: 'score',
        score: nextScore,
        questionIndex: index,
      });

      window.setTimeout(() => {
        goNext(nextScore, nextCorrect, nextMax, nextAnswers);
      }, 850);
    },
    [
      answers,
      correctCount,
      goNext,
      index,
      locked,
      maxStreak,
      question,
      questions,
      score,
      sendMessage,
      streak,
      timeLeft,
    ],
  );

  useEffect(() => {
    if (finished || waitingRival || locked || !question) return;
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
  }, [finished, index, locked, question, resolveAnswer, waitingRival]);

  if (!questions || !question) {
    if (waitingRival) {
      return (
        <AppShell>
          <FullPage>
            <BattleWrap>
              <ModeBadge>Онлайн битва</ModeBadge>
              <QuestionText>Чекаємо результат суперника…</QuestionText>
              <RivalBar>
                <span>
                  {player.name}: {score}
                </span>
                <span>VS</span>
                <RivalRight>
                  {rivalName}: {rivalScore}
                </RivalRight>
              </RivalBar>
            </BattleWrap>
          </FullPage>
        </AppShell>
      );
    }
    return null;
  }

  const timerPct = (timeLeft / question.timeLimit) * 100;
  const danger = timeLeft <= 3;

  return (
    <AppShell>
      <FullPage>
        <BattleWrap>
          {waitingRival ? (
            <>
              <ModeBadge>Онлайн битва</ModeBadge>
              <QuestionText>Ти фінішував! Чекаємо суперника…</QuestionText>
              <RivalBar>
                <span>
                  {player.name}: {score}
                </span>
                <span>VS</span>
                <RivalRight>
                  {rivalName}: {rivalScore}
                </RivalRight>
              </RivalBar>
            </>
          ) : finished && result && !result.won ? (
            <DefeatScreen
              player={player}
              result={result}
              rivalScore={rivalScore}
              rivalName={rivalName}
              rivalSkinId={rival?.skinId}
              answerTimeSec={answerTimeSec}
              brokenStreak={brokenStreak}
              answers={answers}
              onHome={() => {
                leaveRoom();
                navigate('/');
              }}
              onRetry={() => {
                leaveRoom();
                navigate('/battle/quick');
              }}
            />
          ) : finished && result ? (
            <VictoryScreen
              player={player}
              result={result}
              rivalScore={rivalScore}
              rivalName={rivalName}
              rivalSkinId={rival?.skinId}
              rivalCorrect={rivalCorrect}
              rivalMaxStreak={rivalMaxStreak}
              answerTimeSec={answerTimeSec}
              rivalAvgTimeSec={Math.max(
                2,
                Math.round(answerTimeSec / Math.max(1, result.total)) + 2,
              )}
              winStreak={player.streak}
              answers={answers}
              onHome={() => {
                leaveRoom();
                navigate('/');
              }}
              onRetry={() => {
                leaveRoom();
                navigate('/battle/quick');
              }}
            />
          ) : (
            <>
              <BattleTop>
                <BackBtn
                  type="button"
                  onClick={() => {
                    leaveRoom();
                    navigate('/');
                  }}
                  aria-label="Назад"
                >
                  ←
                </BackBtn>
                <ModeBadge>Онлайн битва</ModeBadge>
                <ScoreChip>{score}</ScoreChip>
              </BattleTop>

              <RivalBar>
                <span>
                  {player.name}: {score}
                </span>
                <span>VS</span>
                <RivalRight>
                  <SkinAvatar skinId={rival?.skinId ?? 'novice'} size={28} />{' '}
                  {rivalName}: {rivalScore}
                </RivalRight>
              </RivalBar>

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

              <QuestionCard>
                <CategoryTag>{categoryLabels[question.category]}</CategoryTag>
                <QuestionText>{question.text}</QuestionText>
              </QuestionCard>

              <OptionsList>
                {question.options.map((option, i) => {
                  let state: 'idle' | 'correct' | 'wrong' | 'muted' = 'idle';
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
        </BattleWrap>
      </FullPage>
    </AppShell>
  );
}
