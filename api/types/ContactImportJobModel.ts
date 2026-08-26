import type * as MailhubApi from "../index.js";

/**
 * 연락처 가져오기 작업 진행 상태
 */
export interface ContactImportJobModel {
    /** 작업 ID */
    jobId?: string | undefined;
    status?: MailhubApi.ContactImportStatus | undefined;
    /** 전체 행 수 */
    totalRows?: number | undefined;
    /** 처리된 행 수 */
    processedRows?: number | undefined;
    /** 새로 등록된 연락처 수 */
    importedCount?: number | undefined;
    /** 갱신된 연락처 수 */
    updatedCount?: number | undefined;
    /** 행별 오류 목록 */
    errors?: (MailhubApi.ImportContactErrorModel[] | null) | undefined;
}
