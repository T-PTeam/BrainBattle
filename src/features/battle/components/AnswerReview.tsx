import type { AnswerReviewItem } from '../../../types/game';
import {
  ReviewItem,
  ReviewList,
  ReviewMark,
  ReviewMeta,
  ReviewOption,
  ReviewOptions,
  ReviewQuestion,
  ReviewTitle,
  ReviewWrap,
} from '../styled-components/AnswerReview.styles';

interface AnswerReviewProps {
  answers: AnswerReviewItem[];
}

export function AnswerReview({ answers }: AnswerReviewProps) {
  if (answers.length === 0) return null;

  const correctCount = answers.filter((item) => item.correct).length;

  return (
    <ReviewWrap>
      <ReviewTitle>
        Відповіді · {correctCount}/{answers.length} вірно
      </ReviewTitle>
      <ReviewList>
        {answers.map((item, index) => (
          <ReviewItem key={`${item.questionId}-${index}`} $ok={item.correct}>
            <ReviewMeta>
              <span>Питання {index + 1}</span>
              <ReviewMark $ok={item.correct}>
                {item.correct ? 'Вірно' : 'Помилка'}
              </ReviewMark>
            </ReviewMeta>
            <ReviewQuestion>{item.text}</ReviewQuestion>
            <ReviewOptions>
              {item.options.map((option, optionIndex) => {
                const isCorrect = optionIndex === item.correctIndex;
                const isSelected = optionIndex === item.selectedIndex;
                let tone: 'idle' | 'correct' | 'wrong' | 'muted' = 'muted';
                if (isCorrect) tone = 'correct';
                else if (isSelected) tone = 'wrong';
                return (
                  <ReviewOption
                    key={`${item.questionId}-${optionIndex}`}
                    $tone={tone}
                  >
                    {option}
                  </ReviewOption>
                );
              })}
            </ReviewOptions>
          </ReviewItem>
        ))}
      </ReviewList>
    </ReviewWrap>
  );
}
