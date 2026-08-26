/**
 * 캠페인 본문 내 링크별 클릭 통계
 */
export interface CampaignLinkStatModel {
    /** 링크 URL */
    url?: (string | null) | undefined;
    /** 클릭 수 */
    clicks?: number | undefined;
    /** 고유 클릭 수 */
    uniqueClicks?: number | undefined;
}
