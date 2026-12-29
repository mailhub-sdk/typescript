import type * as MailhubApi from "../index.js";

export interface ContactModelCursorPagedResult {
    /** 목록 */
    items?: MailhubApi.ContactModel[] | undefined;
    /** 다음 페이지 커서 (없으면 마지막 페이지) */
    nextCursor?: (number | null) | undefined;
    /** 전체 수 (첫 페이지에서만 제공) */
    totalCount?: (number | null) | undefined;
}
