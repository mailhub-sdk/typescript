import type * as MailhubApi from "../index.js";

/**
 * 캠페인 정보
 */
export interface CampaignModel {
    /** 캠페인 코드 */
    code?: (string | null) | undefined;
    /** 캠페인 이름 */
    name?: (string | null) | undefined;
    /** 메일 제목 */
    subject?: (string | null) | undefined;
    type?: MailhubApi.CampaignType | undefined;
    /** 발신 이메일 주소 */
    fromEmail?: (string | null) | undefined;
    /** 대상 세그먼트 목록 */
    segments?: (MailhubApi.CampaignSegmentModel[] | null) | undefined;
    /** 사용된 템플릿 Code */
    templateCode?: (string | null) | undefined;
    /** 메일 본문 */
    body?: (string | null) | undefined;
    editorType?: MailhubApi.EditorType | undefined;
    /** 에디터 소스 */
    editorSource?: (string | null) | undefined;
    /** 발송 예약 일시 */
    sendAt?: (string | null) | undefined;
    /** 발송 대상 수 */
    toSend?: number | undefined;
    /** 발송 완료 수 */
    sent?: number | undefined;
    /** 열람 수 */
    views?: number | undefined;
    /** 고유 열람 수 */
    uniqueViews?: number | undefined;
    /** 클릭 수 */
    clicks?: number | undefined;
    /** 고유 클릭 수 */
    uniqueClicks?: number | undefined;
    /** 반송 수 */
    bounces?: number | undefined;
    status?: MailhubApi.CampaignStatus | undefined;
    /** 생성 일시 */
    createdAt?: string | undefined;
    /** 수정 일시 */
    updatedAt?: (string | null) | undefined;
    /** 발송 시작 일시 */
    startedAt?: (string | null) | undefined;
}
