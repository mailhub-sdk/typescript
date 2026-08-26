import type * as MailhubApi from "../../../../index.js";

/**
 * @example
 *     {
 *         code: "code"
 *     }
 */
export interface UpdateSegmentRequest {
    code: string;
    /** 세그먼트 이름 */
    name?: string | null;
    filter?: MailhubApi.SegmentFilterModel;
}
