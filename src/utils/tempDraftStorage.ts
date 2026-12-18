export const TEMP_DRAFT_ID_KEY = "tempDraftId";
export const TEMP_DRAFT_KEY_PREFIX = "videoDraft:temp:";

export type TempDraftPayload = {
  id: string;
  templateId: number;
  stringId: string;
  formValues?: Record<string, string>;
  editableLayers?: unknown[];
  textLayers?: unknown[];
  imageLayers?: unknown[];
  updatedAt: string;
};

export const getTempDraftId = (): string | null => {
  if (typeof window === "undefined") return null;
  return (
    window.sessionStorage.getItem(TEMP_DRAFT_ID_KEY) ||
    window.localStorage.getItem(TEMP_DRAFT_ID_KEY) ||
    null
  );
};

export const setTempDraftId = (tempDraftId: string): void => {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(TEMP_DRAFT_ID_KEY, tempDraftId);
  window.localStorage.setItem(TEMP_DRAFT_ID_KEY, tempDraftId);
};

export const clearTempDraftId = (): void => {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(TEMP_DRAFT_ID_KEY);
  window.localStorage.removeItem(TEMP_DRAFT_ID_KEY);
};

export const getTempDraftKeys = (): string[] => {
  if (typeof window === "undefined") return [];
  const keys: string[] = [];
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i);
    if (key && key.startsWith(TEMP_DRAFT_KEY_PREFIX)) {
      keys.push(key);
    }
  }
  return keys;
};

export const getTempDraft = (tempDraftId: string): TempDraftPayload | null => {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(`${TEMP_DRAFT_KEY_PREFIX}${tempDraftId}`);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as TempDraftPayload;
  } catch {
    return null;
  }
};

export const saveTempDraft = (draft: Omit<TempDraftPayload, "id" | "updatedAt">): string | null => {
  if (typeof window === "undefined") return null;

  try {
    const tempDraftId = `temp_${Date.now()}`;
    const key = `${TEMP_DRAFT_KEY_PREFIX}${tempDraftId}`;
    const payload: TempDraftPayload = {
      ...draft,
      id: tempDraftId,
      updatedAt: new Date().toISOString(),
    };

    window.localStorage.setItem(key, JSON.stringify(payload));
    setTempDraftId(tempDraftId);
    return tempDraftId;
  } catch {
    return null;
  }
};

export const removeTempDraft = (tempDraftId: string): void => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(`${TEMP_DRAFT_KEY_PREFIX}${tempDraftId}`);
};

export const findMatchingTempDraft = (
  templateId: number,
): { draft: TempDraftPayload; tempDraftId: string; tempKey: string } | null => {
  if (typeof window === "undefined") return null;

  const candidateIds = new Set<string>();
  const storedTempDraftId = getTempDraftId();
  if (storedTempDraftId) {
    candidateIds.add(storedTempDraftId);
  }

  getTempDraftKeys().forEach((key) => {
    candidateIds.add(key.slice(TEMP_DRAFT_KEY_PREFIX.length));
  });

  for (const tempDraftId of candidateIds) {
    const tempKey = `${TEMP_DRAFT_KEY_PREFIX}${tempDraftId}`;
    const draft = getTempDraft(tempDraftId);
    if (draft && draft.templateId === templateId) {
      return { draft, tempDraftId, tempKey };
    }
  }

  return null;
};
