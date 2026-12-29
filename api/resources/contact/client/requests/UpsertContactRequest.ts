/**
 * @example
 *     {}
 */
export interface UpsertContactRequest {
    /** 이메일 */
    email?: string;
    /** 이름 (없으면 유지) */
    name?: string | null;
    /** 속성 값 (key: 값, 없는 속성은 유지, null은 삭제) */
    fields?: Record<string, unknown>;
}
