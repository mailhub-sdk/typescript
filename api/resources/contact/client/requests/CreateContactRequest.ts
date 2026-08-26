/**
 * @example
 *     {}
 */
export interface CreateContactRequest {
    /** 이메일 주소 */
    email?: string | null;
    /** 이름 */
    name?: string | null;
    /** 커스텀 필드 값 모음 */
    fields?: Record<string, unknown> | null;
}
