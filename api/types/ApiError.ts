import type * as MailhubApi from "../index.js";

/**
 * API 오류 응답
 */
export interface ApiError {
    /** 오류 코드 */
    code?: (string | null) | undefined;
    /** HTTP 상태 코드 */
    status?: number | undefined;
    /** 오류 메시지 */
    message?: (string | null) | undefined;
    /** 필드별 상세 오류 목록 */
    errors?: (MailhubApi.ApiErrorDetail[] | null) | undefined;
}
