import type * as MailhubApi from "../../../../index.js";

/**
 * @example
 *     {}
 */
export interface GetCampaignsRequest {
    /** 이름, 제목 등으로 검색할 키워드 */
    search?: string;
    /** 캠페인 상태 필터 */
    status?: MailhubApi.CampaignStatus;
    /** 정렬 기준 필드명 */
    sortBy?: string;
    /** 정렬 방향 (asc, desc) */
    sortDirection?: string;
    /** 페이지 크기 (기본값 10) */
    pageSize?: number;
    /** 페이지 번호 (1부터 시작, 기본값 1) */
    pageIndex?: number;
}
