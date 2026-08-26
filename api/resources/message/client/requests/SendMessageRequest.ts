/**
 * @example
 *     {}
 */
export interface SendMessageRequest {
    /** 수신 이메일 주소 */
    toEmail?: string | null;
    /** 발신 이메일 주소 */
    fromEmail?: string | null;
    /** 메일 제목 */
    subject?: string | null;
    /** 원본 HTML 본문 (templateCode 미지정 시 사용) */
    body?: string | null;
    /** 사용할 템플릿 코드 (지정 시 body는 무시됨) */
    templateCode?: string | null;
    /** 템플릿/본문 내 {{ key }} 치환에 사용할 데이터 */
    templateData?: Record<string, unknown> | null;
    /** 예약 발송 일시 (미지정 시 즉시 발송) */
    sendAt?: string | null;
}
