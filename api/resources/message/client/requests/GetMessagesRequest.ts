import type * as MailhubApi from "../../../../index.js";

/**
 * @example
 *     {}
 */
export interface GetMessagesRequest {
    /** 수신 이메일 */
    toEmail?: string;
    /** 캠페인 ID */
    campaignId?: number;
    /** 발송 구분 */
    source?: MailhubApi.MessageSource;
    /** 상태 */
    status?: MailhubApi.MessageStatus;
    /** 조회 시작 시각 */
    from?: string;
    /** 조회 종료 시각 */
    to?: string;
    /** 이전 응답의 nextCursor */
    cursor?: number;
    /** 페이지 크기 */
    pageSize?: number;
}
