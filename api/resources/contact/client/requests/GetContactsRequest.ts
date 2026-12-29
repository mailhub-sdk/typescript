/**
 * @example
 *     {}
 */
export interface GetContactsRequest {
    /** 검색할 이메일 또는 이름 */
    q?: string;
    /** 세그먼트 ID */
    segmentId?: number;
    /** 이전 응답의 nextCursor */
    cursor?: number;
    /** 페이지 크기 */
    pageSize?: number;
}
