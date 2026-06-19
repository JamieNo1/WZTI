import { heroMappings } from '../data/heroMapping';
import { questions } from '../data/questions';
import { resultCards } from '../data/results';
import type { MbtiDimension, MbtiType, ResultCard } from '../types/wzti';
import {
  DIMENSION_LETTERS,
  DIMENSION_ORDER,
  EXPECTED_QUESTION_COUNT,
  MBTI_TYPES,
} from './calculateResult';

interface DataValidationSummary {
  questionCount: number;
  dimensionCounts: Record<MbtiDimension, number>;
  heroMappingCount: number;
  resultCardCount: number;
}

export interface DataValidationResult {
  valid: boolean;
  errors: string[];
  summary: DataValidationSummary;
}

const REQUIRED_RESULT_FIELDS: readonly (keyof ResultCard)[] = [
  'mbti',
  'hero',
  'title',
  'keywords',
  'description',
  'highlightMoment',
  'weakness',
  'bestTeammates',
  'worstTeammates',
  'shareText',
];

function createEmptyDimensionCounts(): Record<MbtiDimension, number> {
  return {
    EI: 0,
    SN: 0,
    TF: 0,
    JP: 0,
  };
}

function hasResultFieldContent(resultCard: ResultCard, field: keyof ResultCard): boolean {
  const value = resultCard[field];

  if (Array.isArray(value)) {
    return value.length > 0 && value.every((item) => item.trim().length > 0);
  }

  return value.trim().length > 0;
}

function findDuplicateMbtiTypes(items: readonly { mbti: MbtiType }[]): MbtiType[] {
  const seen = new Set<MbtiType>();
  const duplicates = new Set<MbtiType>();

  for (const item of items) {
    if (seen.has(item.mbti)) {
      duplicates.add(item.mbti);
    }

    seen.add(item.mbti);
  }

  return [...duplicates];
}

export function validateData(): DataValidationResult {
  const errors: string[] = [];
  const dimensionCounts = createEmptyDimensionCounts();

  for (const question of questions) {
    dimensionCounts[question.dimension] += 1;

    const allowedLetters = DIMENSION_LETTERS[question.dimension];

    if (!allowedLetters.includes(question.optionALetter)) {
      errors.push(`题目 ${question.id} 的 A 对应 ${question.optionALetter}，不属于 ${question.dimension} 维度。`);
    }

    if (!allowedLetters.includes(question.optionBLetter)) {
      errors.push(`题目 ${question.id} 的 B 对应 ${question.optionBLetter}，不属于 ${question.dimension} 维度。`);
    }
  }

  if (questions.length !== EXPECTED_QUESTION_COUNT) {
    errors.push(`题库数量应为 ${EXPECTED_QUESTION_COUNT} 道，当前为 ${questions.length} 道。`);
  }

  for (const dimension of DIMENSION_ORDER) {
    if (dimensionCounts[dimension] !== 5) {
      errors.push(`${dimension} 维度应为 5 道，当前为 ${dimensionCounts[dimension]} 道。`);
    }
  }

  if (heroMappings.length !== MBTI_TYPES.length) {
    errors.push(`英雄映射应为 ${MBTI_TYPES.length} 个，当前为 ${heroMappings.length} 个。`);
  }

  if (resultCards.length !== MBTI_TYPES.length) {
    errors.push(`结果卡应为 ${MBTI_TYPES.length} 个，当前为 ${resultCards.length} 个。`);
  }

  const heroMappingMbtiSet = new Set(heroMappings.map((mapping) => mapping.mbti));
  const resultCardMbtiSet = new Set(resultCards.map((resultCard) => resultCard.mbti));
  const duplicateHeroMappings = findDuplicateMbtiTypes(heroMappings);
  const duplicateResultCards = findDuplicateMbtiTypes(resultCards);

  for (const mbti of MBTI_TYPES) {
    if (!heroMappingMbtiSet.has(mbti)) {
      errors.push(`缺少 ${mbti} 的英雄映射。`);
    }

    if (!resultCardMbtiSet.has(mbti)) {
      errors.push(`缺少 ${mbti} 的结果卡。`);
    }
  }

  for (const mbti of duplicateHeroMappings) {
    errors.push(`${mbti} 的英雄映射重复。`);
  }

  for (const mbti of duplicateResultCards) {
    errors.push(`${mbti} 的结果卡重复。`);
  }

  for (const mapping of heroMappings) {
    const resultCard = resultCards.find((item) => item.mbti === mapping.mbti);

    if (!resultCard) {
      errors.push(`${mapping.mbti} 的英雄映射没有对应结果卡。`);
      continue;
    }

    if (resultCard.hero !== mapping.hero) {
      errors.push(`${mapping.mbti} 的英雄不一致：映射为 ${mapping.hero}，结果卡为 ${resultCard.hero}。`);
    }
  }

  for (const resultCard of resultCards) {
    const mapping = heroMappings.find((item) => item.mbti === resultCard.mbti);

    if (!mapping) {
      errors.push(`${resultCard.mbti} 的结果卡没有对应英雄映射。`);
    }

    for (const field of REQUIRED_RESULT_FIELDS) {
      if (!hasResultFieldContent(resultCard, field)) {
        errors.push(`${resultCard.mbti} 的结果卡字段 ${String(field)} 为空。`);
      }
    }
  }

  const istjMapping = heroMappings.find((mapping) => mapping.mbti === 'ISTJ');

  if (istjMapping?.hero !== '亚瑟') {
    errors.push(`ISTJ 应对应亚瑟，当前为 ${istjMapping?.hero ?? '缺失'}。`);
  }

  return {
    valid: errors.length === 0,
    errors,
    summary: {
      questionCount: questions.length,
      dimensionCounts,
      heroMappingCount: heroMappings.length,
      resultCardCount: resultCards.length,
    },
  };
}

export function assertValidData(): void {
  const result = validateData();

  if (!result.valid) {
    throw new Error(`WZTI 数据自检失败：${result.errors.join(' ')}`);
  }
}
