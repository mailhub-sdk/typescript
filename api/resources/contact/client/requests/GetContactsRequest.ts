import type * as MailhubApi from "../../../../index.js";

/**
 * @example
 *     {}
 */
export interface GetContactsRequest {
    /** 이메일, 이름 등으로 검색할 키워드 */
    search?: string;
    /** 특정 세그먼트에 속한 연락처만 조회 */
    segmentId?: number;
    /** 특정 상태의 연락처만 조회 */
    status?: MailhubApi.ContactStatus;
    /** 정렬 기준 필드명 */
    sortBy?: string;
    /** 정렬 방향 (asc, desc) */
    sortDirection?: string;
    /** 페이지 크기 (기본값 10) */
    pageSize?: number;
    /** 이전 응답의 NextCursor 값 (비어있으면 첫 페이지) */
    cursor?: string;
}
