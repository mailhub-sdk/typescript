/**
 * @example
 *     {}
 */
export interface GetSuppressionsRequest {
    /** 검색할 이메일 */
    q?: string;
    /** 페이지 번호 */
    pageIndex?: number;
    /** 페이지 크기 */
    pageSize?: number;
}
