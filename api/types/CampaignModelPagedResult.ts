import type * as MailhubApi from "../index.js";

/**
 * 페이지네이션 목록 결과
 */
export interface CampaignModelPagedResult {
    /** 페이지 번호 (1부터 시작) */
    pageIndex?: number | undefined;
    /** 페이지 크기 */
    pageSize?: number | undefined;
    /** 전체 항목 수 */
    totalCount?: number | undefined;
    /** 현재 페이지의 항목 목록 */
    items?: (MailhubApi.CampaignModel[] | null) | undefined;
}
