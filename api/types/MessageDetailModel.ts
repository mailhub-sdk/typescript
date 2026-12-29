import type * as MailhubApi from "../index.js";

export interface MessageDetailModel {
    /** 메시지 ID */
    id?: number | undefined;
    /** 발신 이메일 */
    fromEmail?: string | undefined;
    /** 수신 이메일 */
    toEmail?: string | undefined;
    /** 제목 */
    subject?: string | undefined;
    /** 상태 */
    status?: MailhubApi.MessageStatus | undefined;
    /** 발송 예정 시각 */
    sendAt?: string | undefined;
    /** 실패 사유 */
    error?: (string | null) | undefined;
    /** 생성 시각 */
    createdAt?: string | undefined;
    /** 캠페인 ID */
    campaignId?: (number | null) | undefined;
    /** 캠페인 이름 (목록에서만 제공) */
    campaignName?: (string | null) | undefined;
    /** 발신자 이름 */
    fromName?: (string | null) | undefined;
    /** HTML 본문 (발송 전에만 제공) */
    html?: (string | null) | undefined;
    /** 텍스트 본문 (발송 전에만 제공) */
    text?: (string | null) | undefined;
    /** 첨부 파일 목록 */
    attachments?: MailhubApi.MessageAttachmentModel[] | undefined;
    /** 이벤트 목록 */
    events?: MailhubApi.MessageEventModel[] | undefined;
}
