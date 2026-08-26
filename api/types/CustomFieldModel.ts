import type * as MailhubApi from "../index.js";

/**
 * 커스텀 필드 정보
 */
export interface CustomFieldModel {
    /** 필드 키 */
    key?: (string | null) | undefined;
    /** 필드 이름 */
    name?: (string | null) | undefined;
    type?: MailhubApi.CustomFieldType | undefined;
    /** 생성 일시 */
    createdAt?: string | undefined;
    /** 수정 일시 */
    updatedAt?: string | undefined;
}
