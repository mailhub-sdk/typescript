/**
 * 발송 이력 모델
 */
export interface MessageModel {
    /** 메시지 GUID */
    guid?: string | undefined;
    /** 수신 이메일 주소 */
    toEmail?: (string | null) | undefined;
    /** 발신 이메일 주소 */
    fromEmail?: (string | null) | undefined;
    /** 메일 제목 */
    subject?: (string | null) | undefined;
    /** 메일 본문 (HTML) */
    body?: (string | null) | undefined;
    /** 메일 본문 (Plain Text) */
    plainText?: (string | null) | undefined;
    /** 발송 상태 */
    status?: (string | null) | undefined;
    /** 예약 발송 일시 */
    scheduledAt?: (string | null) | undefined;
    /** 오류 메시지 */
    errorMessage?: (string | null) | undefined;
    /** 반송 유형 */
    bounceReason?: (string | null) | undefined;
    /** 반송 사유 */
    bounceMessage?: (string | null) | undefined;
    /** 메시지 ID */
    providerMessageId?: (string | null) | undefined;
    /** 발송 시도 횟수 */
    attemptCount?: number | undefined;
    /** 마지막 발송 시도 일시 */
    lastAttemptedAt?: (string | null) | undefined;
    /** 생성 일시 */
    createdAt?: string | undefined;
    /** 발송 완료 일시 */
    sentAt?: (string | null) | undefined;
}
