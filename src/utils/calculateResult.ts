import { heroMappings } from '../data/heroMapping';
import { questions } from '../data/questions';
import { resultCards } from '../data/results';
import type {
  AnswerRecord,
  Choice,
  HeroMapping,
  MbtiDimension,
  MbtiLetter,
  MbtiType,
  Question,
  QuestionId,
  ResultCard,
  ScoreResult,
  TestResult,
} from '../types/wzti';

export const EXPECTED_QUESTION_COUNT = 20;

export const CHOICES: readonly Choice[] = ['A', 'B'];

export const MBTI_TYPES: readonly MbtiType[] = [
  'ISTJ',
  'ISFJ',
  'INFJ',
  'INTJ',
  'ISTP',
  'ISFP',
  'INFP',
  'INTP',
  'ESTP',
  'ESFP',
  'ENFP',
  'ENTP',
  'ESTJ',
  'ESFJ',
  'ENFJ',
  'ENTJ',
];

export const DIMENSION_ORDER: readonly MbtiDimension[] = ['EI', 'SN', 'TF', 'JP'];

export const DIMENSION_LETTERS: Record<MbtiDimension, readonly [MbtiLetter, MbtiLetter]> = {
  EI: ['E', 'I'],
  SN: ['S', 'N'],
  TF: ['T', 'F'],
  JP: ['J', 'P'],
};

export const DEFAULT_DIMENSION_LETTERS: Record<MbtiDimension, MbtiLetter> = {
  EI: 'I',
  SN: 'N',
  TF: 'F',
  JP: 'P',
};

const questionById = new Map<QuestionId, Question>(
  questions.map((question) => [question.id, question]),
);

function createEmptyScores(): ScoreResult {
  return {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };
}

function isChoice(value: string): value is Choice {
  return CHOICES.includes(value as Choice);
}

function isMbtiType(value: string): value is MbtiType {
  return MBTI_TYPES.includes(value as MbtiType);
}

function getSelectedLetter(question: Question, choice: Choice): MbtiLetter {
  return choice === 'A' ? question.optionALetter : question.optionBLetter;
}

function calculateScoresFromValidatedAnswers(answers: readonly AnswerRecord[]): ScoreResult {
  const scores = createEmptyScores();

  for (const answer of answers) {
    const question = questionById.get(answer.questionId);

    if (!question) {
      throw new Error(`无法计算得分：题目 ${answer.questionId} 不存在。`);
    }

    const letter = getSelectedLetter(question, answer.choice);
    scores[letter] += 1;
  }

  return scores;
}

function getLastAnsweredLetterForDimension(
  answers: readonly AnswerRecord[],
  dimension: MbtiDimension,
): MbtiLetter | null {
  const answerByQuestionId = new Map<QuestionId, Choice>(
    answers.map((answer) => [answer.questionId, answer.choice]),
  );
  const lastQuestionInDimension = [...questions]
    .filter((question) => question.dimension === dimension)
    .sort((a, b) => b.order - a.order)
    .find((question) => answerByQuestionId.has(question.id));

  if (!lastQuestionInDimension) {
    return null;
  }

  const choice = answerByQuestionId.get(lastQuestionInDimension.id);
  return choice ? getSelectedLetter(lastQuestionInDimension, choice) : null;
}

function calculateMbtiTypeFromScores(
  scores: ScoreResult,
  answers: readonly AnswerRecord[],
): MbtiType {
  const mbti = DIMENSION_ORDER.map((dimension) =>
    resolveDimensionLetter(scores, dimension, answers),
  ).join('');

  if (!isMbtiType(mbti)) {
    throw new Error(`计算出的 MBTI 类型无效：${mbti}。请检查题库维度和计分逻辑。`);
  }

  return mbti;
}

export function validateAnswers(answers: readonly AnswerRecord[]): void {
  const errors: string[] = [];
  const seenQuestionIds = new Set<QuestionId>();

  if (answers.length !== EXPECTED_QUESTION_COUNT) {
    errors.push(`答案数量必须为 ${EXPECTED_QUESTION_COUNT} 条，当前为 ${answers.length} 条。`);
  }

  for (const answer of answers) {
    if (!questionById.has(answer.questionId)) {
      errors.push(`答案包含不存在的题目 ID：${answer.questionId}。`);
      continue;
    }

    if (seenQuestionIds.has(answer.questionId)) {
      errors.push(`题目 ${answer.questionId} 被重复回答。`);
    }

    seenQuestionIds.add(answer.questionId);

    if (!isChoice(answer.choice)) {
      errors.push(`题目 ${answer.questionId} 的选项无效：${String(answer.choice)}。`);
    }
  }

  const missingQuestionIds = questions
    .filter((question) => !seenQuestionIds.has(question.id))
    .map((question) => question.id);

  if (missingQuestionIds.length > 0) {
    errors.push(`答案缺少题目：${missingQuestionIds.join('、')}。`);
  }

  if (errors.length > 0) {
    throw new Error(`答案校验失败：${errors.join(' ')}`);
  }
}

export function calculateScores(answers: readonly AnswerRecord[]): ScoreResult {
  validateAnswers(answers);
  return calculateScoresFromValidatedAnswers(answers);
}

export function resolveDimensionLetter(
  scores: ScoreResult,
  dimension: MbtiDimension,
  answers: readonly AnswerRecord[],
): MbtiLetter {
  const [leftLetter, rightLetter] = DIMENSION_LETTERS[dimension];

  if (scores[leftLetter] > scores[rightLetter]) {
    return leftLetter;
  }

  if (scores[rightLetter] > scores[leftLetter]) {
    return rightLetter;
  }

  // 平分规则是未来题数变化时的扩展兜底，待用户测试验证。
  return getLastAnsweredLetterForDimension(answers, dimension) ?? DEFAULT_DIMENSION_LETTERS[dimension];
}

export function calculateMbtiType(answers: readonly AnswerRecord[]): MbtiType {
  validateAnswers(answers);
  const scores = calculateScoresFromValidatedAnswers(answers);
  return calculateMbtiTypeFromScores(scores, answers);
}

export function getHeroMappingByMbti(mbti: MbtiType): HeroMapping {
  const mapping = heroMappings.find((item) => item.mbti === mbti);

  if (!mapping) {
    throw new Error(`找不到 ${mbti} 的 MBTI - 英雄映射。请检查 src/data/heroMapping.ts。`);
  }

  return mapping;
}

export function getResultCardByMbti(mbti: MbtiType): ResultCard {
  const resultCard = resultCards.find((item) => item.mbti === mbti);

  if (!resultCard) {
    throw new Error(`找不到 ${mbti} 的结果卡文案。请检查 src/data/results.ts。`);
  }

  return resultCard;
}

export function getResultByAnswers(answers: readonly AnswerRecord[]): TestResult {
  validateAnswers(answers);

  const scores = calculateScoresFromValidatedAnswers(answers);
  const mbti = calculateMbtiTypeFromScores(scores, answers);
  const heroMapping = getHeroMappingByMbti(mbti);
  const resultCard = getResultCardByMbti(mbti);

  if (heroMapping.hero !== resultCard.hero) {
    throw new Error(
      `${mbti} 的英雄映射与结果卡不一致：映射为 ${heroMapping.hero}，结果卡为 ${resultCard.hero}。`,
    );
  }

  return {
    mbti,
    hero: heroMapping.hero,
    resultCard,
    scores,
  };
}

export function calculateResult(answers: readonly AnswerRecord[]): TestResult {
  return getResultByAnswers(answers);
}

export function createAllAAnswers(): AnswerRecord[] {
  return questions.map((question) => ({
    questionId: question.id,
    choice: 'A',
  }));
}

export function createAllBAnswers(): AnswerRecord[] {
  return questions.map((question) => ({
    questionId: question.id,
    choice: 'B',
  }));
}

export function createAlternatingAnswers(): AnswerRecord[] {
  return questions.map((question, index) => ({
    questionId: question.id,
    choice: index % 2 === 0 ? 'A' : 'B',
  }));
}
