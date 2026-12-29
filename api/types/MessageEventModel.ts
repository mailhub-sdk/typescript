import type * as MailhubApi from "../index.js";

export interface MessageEventModel {
    /** 종류 */
    type?: MailhubApi.MessageEventType | undefined;
    /** 발생 시각 */
    occurredAt?: string | undefined;
    /** 반송 사유 또는 클릭한 링크 */
    detail?: (string | null) | undefined;
}
