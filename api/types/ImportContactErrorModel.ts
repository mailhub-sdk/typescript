/**
 * 연락처 가져오기 중 발생한 행 단위 오류
 */
export interface ImportContactErrorModel {
    /** 오류가 발생한 행 번호 */
    row?: number | undefined;
    /** 오류 메시지 */
    message?: (string | null) | undefined;
}
