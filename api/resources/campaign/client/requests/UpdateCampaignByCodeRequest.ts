import type * as MailhubApi from "../../../../index.js";

/**
 * @example
 *     {
 *         code: "code"
 *     }
 */
export interface UpdateCampaignByCodeRequest {
    code: string;
    /** 캠페인 이름 */
    name?: string | null;
    /** 메일 제목 */
    subject?: string | null;
    type?: MailhubApi.CampaignType;
    /** 발신 이메일 주소 */
    fromEmail?: string | null;
    /** 대상 세그먼트 Code 목록 */
    segmentCodes?: string[] | null;
    /** 첨부할 미디어 Code 목록 */
    mediaCodes?: string[] | null;
    /** 사용할 템플릿 Code */
    templateCode?: string | null;
    /** 메일 본문 */
    body?: string | null;
    /** 발송 예약 일시 */
    sendAt?: string | null;
}
