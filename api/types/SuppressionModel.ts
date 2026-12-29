import type * as MailhubApi from "../index.js";

export interface SuppressionModel {
    /** 차단 ID */
    id?: number | undefined;
    /** 이메일 */
    email?: string | undefined;
    /** 차단 사유 */
    reason?: MailhubApi.SuppressionReason | undefined;
    /** 차단 시각 */
    createdAt?: string | undefined;
}
