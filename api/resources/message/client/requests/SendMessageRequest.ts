import type * as MailhubApi from "../../../../index.js";

/**
 * @example
 *     {}
 */
export interface SendMessageRequest {
    /** 중복 발송 방지 키 (최대 200자) */
    "idempotency-Key"?: string;
    /** 발신 이메일 (인증된 도메인) */
    fromEmail?: string;
    /** 발신자 이름 */
    fromName?: string | null;
    /** 수신 이메일 */
    toEmail?: string;
    /** 제목 */
    subject?: string;
    /** HTML 본문 (html, text 중 하나는 필수) */
    html?: string | null;
    /** 텍스트 본문 (html, text 중 하나는 필수) */
    text?: string | null;
    /** 첨부 파일 목록 (최대 20개, 합계 20MB, 합계 1MB 초과는 14일간 받는 링크로 발송) */
    attachments?: MailhubApi.SendAttachmentRequest[];
    /** 예약 시각 (최대 30일 뒤, 없으면 바로 발송) */
    sendAt?: string | null;
}
