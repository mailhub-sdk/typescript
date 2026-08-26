import type * as MailhubApi from "../../../../index.js";

/**
 * @example
 *     {}
 */
export interface CreateCustomFieldRequest {
    /** 필드 키 */
    key?: string | null;
    /** 필드 이름 */
    name?: string | null;
    type?: MailhubApi.CustomFieldType;
}
