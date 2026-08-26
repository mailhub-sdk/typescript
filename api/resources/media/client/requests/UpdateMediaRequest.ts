/**
 * @example
 *     {
 *         code: "code"
 *     }
 */
export interface UpdateMediaRequest {
    code: string;
    /** 파일명 */
    originalFileName?: string | null;
}
