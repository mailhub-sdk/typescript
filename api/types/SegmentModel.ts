import type * as MailhubApi from "../index.js";

/**
 * 세그먼트 정보
 */
export interface SegmentModel {
    /** 세그먼트 코드 */
    code?: (string | null) | undefined;
    /** 세그먼트 이름 */
    name?: (string | null) | undefined;
    filter?: MailhubApi.SegmentFilterModel | undefined;
    /** 필터에 해당하는 연락처 수 */
    contactCount?: number | undefined;
    /** 마지막 동기화 일시 */
    lastSyncedAt?: (string | null) | undefined;
    syncStatus?: MailhubApi.SegmentSyncStatus | undefined;
    /** 동기화 시작 일시 */
    syncStartedAt?: (string | null) | undefined;
    /** 동기화 완료 일시 */
    syncCompletedAt?: (string | null) | undefined;
    /** 동기화 오류 메시지 */
    syncError?: (string | null) | undefined;
    /** 생성 일시 */
    createdAt?: string | undefined;
    /** 수정 일시 */
    updatedAt?: (string | null) | undefined;
}
