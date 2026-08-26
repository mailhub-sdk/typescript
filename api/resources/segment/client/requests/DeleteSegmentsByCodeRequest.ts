/**
 * @example
 *     {}
 */
export interface DeleteSegmentsByCodeRequest {
    /** 전체 삭제 여부 (true이면 Codes는 무시) */
    all?: boolean;
    /** 삭제할 세그먼트 Code 목록 */
    codes?: string[] | null;
}
