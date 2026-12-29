import type * as MailhubApi from "../index.js";

export interface ContactFieldModel {
    /** 속성 ID */
    id?: number | undefined;
    /** 속성 key */
    key?: string | undefined;
    /** 이름 */
    name?: string | undefined;
    /** 종류 */
    type?: MailhubApi.ContactFieldType | undefined;
}
