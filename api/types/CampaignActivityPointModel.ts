/**
 * 캠페인 활동 추이의 시점별 통계
 */
export interface CampaignActivityPointModel {
    /** 집계 시각 */
    timestamp?: string | undefined;
    /** 발송 수 */
    sent?: number | undefined;
    /** 열람 수 */
    opens?: number | undefined;
    /** 클릭 수 */
    clicks?: number | undefined;
    /** 반송 수 */
    bounced?: number | undefined;
}
