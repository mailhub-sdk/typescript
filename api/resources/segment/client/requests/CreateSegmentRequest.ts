import type * as MailhubApi from "../../../../index.js";

/**
 * @example
 *     {}
 */
export interface CreateSegmentRequest {
    /** 세그먼트 이름 */
    name?: string | null;
    filter?: MailhubApi.SegmentFilterModel;
}
