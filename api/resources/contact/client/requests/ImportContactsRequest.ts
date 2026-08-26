import type * as core from "../../../../../core/index.js";

/**
 * @example
 *     {}
 */
export interface ImportContactsRequest {
    file?: core.file.Uploadable | undefined;
    validateEmailDomain?: boolean;
}
