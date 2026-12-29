export interface SaveContactRequest {
    /** 이메일 */
    email?: string | undefined;
    /** 이름 */
    name?: (string | null) | undefined;
    /** 속성 값 (key: 값, 없는 속성은 삭제) */
    fields?: Record<string, unknown> | undefined;
}
