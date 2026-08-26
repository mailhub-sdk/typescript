import type * as MailhubApi from "../index.js";

/**
 * 커서 기반 페이지네이션 목록 결과
 */
export interface MessageModelCursorPagedResult {
    /** 페이지 크기 */
    pageSize?: number | undefined;
    /** 전체 항목 수 */
    totalCount?: number | undefined;
    /** 현재 페이지의 항목 목록 */
    items?: (MailhubApi.MessageModel[] | null) | undefined;
    /** 다음 페이지 조회에 사용할 불투명 커서 (더 이상 없으면 null) */
    nextCursor?: (string | null) | undefined;
    /** 다음 페이지 존재 여부 */
    hasMore?: boolean | undefined;
}
