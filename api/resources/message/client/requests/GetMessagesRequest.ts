/**
 * @example
 *     {}
 */
export interface GetMessagesRequest {
    /** 수신 이메일, 제목 등으로 검색할 키워드 */
    search?: string;
    /** 발송 상태 필터 */
    status?: string;
    /** 정렬 기준 필드명 */
    sortBy?: string;
    /** 정렬 방향 (asc, desc) */
    sortDirection?: string;
    /** 페이지 크기 (기본값 10) */
    pageSize?: number;
    /** 이전 응답의 NextCursor 값 (비어있으면 첫 페이지) */
    cursor?: string;
}
