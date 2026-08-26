/**
 * @example
 *     {
 *         guid: "guid"
 *     }
 */
export interface UpdateContactRequest {
    guid: string;
    /** 이메일 주소 */
    email?: string | null;
    /** 이름 */
    name?: string | null;
    /** 커스텀 필드 값 모음 */
    fields?: Record<string, unknown> | null;
}
