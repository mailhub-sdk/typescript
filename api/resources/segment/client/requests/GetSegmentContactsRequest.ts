import type * as MailhubApi from "../../../../index.js";

/**
 * @example
 *     {}
 */
export interface GetSegmentContactsRequest {
    filter?: MailhubApi.SegmentFilterModel;
    /** 페이지 번호 (1부터 시작, 기본값 1) */
    pageIndex?: number | null;
    /** 페이지 크기 (기본값 20) */
    pageSize?: number | null;
}
