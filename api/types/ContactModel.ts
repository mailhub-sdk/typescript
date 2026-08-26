import type * as MailhubApi from "../index.js";

/**
 * 연락처 정보
 */
export interface ContactModel {
    /** 연락처 GUID (트래킹 및 외부 참조용) */
    guid?: string | undefined;
    /** 이메일 주소 */
    email?: (string | null) | undefined;
    /** 이름 */
    name?: (string | null) | undefined;
    status?: MailhubApi.ContactStatus | undefined;
    /** 소속된 세그먼트 목록 */
    segments?: (MailhubApi.ContactSegmentModel[] | null) | undefined;
    /** 커스텀 필드 값 모음 */
    fields?: (Record<string, unknown> | null) | undefined;
    /** 생성 일시 */
    createdAt?: string | undefined;
    /** 수정 일시 */
    updatedAt?: string | undefined;
}
