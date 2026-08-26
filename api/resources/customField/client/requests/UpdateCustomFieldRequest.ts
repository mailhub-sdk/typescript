import type * as MailhubApi from "../../../../index.js";

/**
 * @example
 *     {
 *         key: "key"
 *     }
 */
export interface UpdateCustomFieldRequest {
    key: string;
    /** 필드 이름 */
    name?: string | null;
    type?: MailhubApi.CustomFieldType;
}
