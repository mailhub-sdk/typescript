import type * as MailhubApi from "../../../../index.js";

/**
 * @example
 *     {
 *         id: 1000000,
 *         body: {}
 *     }
 */
export interface UpdateContactRequest {
    id: number;
    body: MailhubApi.SaveContactRequest;
}
