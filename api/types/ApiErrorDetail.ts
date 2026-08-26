/**
 * 필드 단위 오류 상세
 */
export interface ApiErrorDetail {
    /** 오류가 발생한 필드명 */
    field?: (string | null) | undefined;
    /** 오류 메시지 */
    message?: (string | null) | undefined;
}
