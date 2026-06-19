import type { Choice, MbtiType, QuestionId } from '../types/wzti';

export type AnalyticsEventName =
  | 'page_view'
  | 'start_test'
  | 'answer_question'
  | 'complete_test'
  | 'view_result'
  | 'copy_share_text'
  | 'restart_test';

export type AnalyticsPayload = {
  page?: string;
  questionId?: QuestionId;
  questionOrder?: number;
  choice?: Choice;
  answeredCount?: number;
  mbti?: MbtiType;
  hero?: string;
};

export type AnalyticsEventRecord = AnalyticsPayload & {
  eventName: AnalyticsEventName;
  timestamp: string;
  sessionId: string;
};

const SESSION_STORAGE_KEY = 'wzti_anonymous_session_id';

let memorySessionId: string | null = null;
let lastPageViewKey: string | null = null;
let lastPageViewAt = 0;

function getSessionStorage(): Storage | null {
  try {
    if (typeof window === 'undefined') {
      return null;
    }

    return window.sessionStorage;
  } catch {
    return null;
  }
}

function createAnonymousId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `wzti_${crypto.randomUUID()}`;
  }

  const timestampPart = Date.now().toString(36);
  const randomPart = Math.random().toString(36).slice(2, 10);

  return `wzti_${timestampPart}_${randomPart}`;
}

export function getAnonymousSessionId(): string {
  if (memorySessionId) {
    return memorySessionId;
  }

  const storage = getSessionStorage();
  const storedSessionId = storage?.getItem(SESSION_STORAGE_KEY);

  if (storedSessionId) {
    memorySessionId = storedSessionId;
    return storedSessionId;
  }

  const nextSessionId = createAnonymousId();
  memorySessionId = nextSessionId;

  try {
    storage?.setItem(SESSION_STORAGE_KEY, nextSessionId);
  } catch {
    // 统计不可用时不影响用户完成测试。
  }

  return nextSessionId;
}

// 第一版匿名统计适配器：只输出流程事件，不采集姓名、手机号、微信号、QQ 号、游戏账号或精确位置。
export function trackEvent(eventName: AnalyticsEventName, payload: AnalyticsPayload = {}): void {
  try {
    const now = Date.now();

    if (eventName === 'page_view') {
      const pageViewKey = payload.page ?? 'unknown';

      if (lastPageViewKey === pageViewKey && now - lastPageViewAt < 500) {
        return;
      }

      lastPageViewKey = pageViewKey;
      lastPageViewAt = now;
    }

    const eventRecord: AnalyticsEventRecord = {
      eventName,
      timestamp: new Date().toISOString(),
      sessionId: getAnonymousSessionId(),
      ...payload,
    };

    const logEvent = () => {
      console.log('[wzti:event]', eventRecord);
    };

    if (typeof queueMicrotask === 'function') {
      queueMicrotask(logEvent);
      return;
    }

    window.setTimeout(logEvent, 0);
  } catch {
    // 统计失败时保持 no-op，不阻塞页面主流程。
  }
}
