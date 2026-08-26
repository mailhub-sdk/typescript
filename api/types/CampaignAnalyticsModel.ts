/**
 * 캠페인 성과 분석 통계
 */
export interface CampaignAnalyticsModel {
    /** 캠페인 ID */
    campaignId?: number | undefined;
    /** 캠페인 Code */
    campaignCode?: (string | null) | undefined;
    /** 발송 수 */
    sent?: number | undefined;
    /** 열람 수 */
    views?: number | undefined;
    /** 고유 열람 수 */
    uniqueViews?: number | undefined;
    /** 클릭 수 */
    clicks?: number | undefined;
    /** 고유 클릭 수 */
    uniqueClicks?: number | undefined;
    /** 열람율 */
    openRate?: number | undefined;
    /** 고유 열람율 */
    uniqueOpenRate?: number | undefined;
    /** 클릭율 */
    clickRate?: number | undefined;
    /** 고유 클릭율 */
    uniqueClickRate?: number | undefined;
}
