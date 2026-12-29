import type * as MailhubApi from "../index.js";

export interface SuppressionModelPagedResult {
    /** 페이지 번호 */
    pageIndex?: number | undefined;
    /** 페이지 크기 */
    pageSize?: number | undefined;
    /** 전체 수 */
    totalCount?: number | undefined;
    /** 목록 */
    items?: MailhubApi.SuppressionModel[] | undefined;
}
