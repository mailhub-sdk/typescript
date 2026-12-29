import type * as MailhubApi from "../index.js";

export interface ApiError {
    /** 오류 코드 */
    code?: string | undefined;
    /** HTTP 상태 코드 */
    status?: number | undefined;
    /** 오류 메시지 */
    message?: string | undefined;
    /** 필드별 오류 목록 */
    errors?: MailhubApi.ApiErrorDetail[] | undefined;
}
