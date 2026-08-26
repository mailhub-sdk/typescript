import type * as MailhubApi from "../index.js";

/**
 * 템플릿 정보
 */
export interface TemplateModel {
    /** 템플릿 이름 */
    name?: (string | null) | undefined;
    /** 템플릿 코드 */
    code?: (string | null) | undefined;
    /** 템플릿 본문 */
    body?: (string | null) | undefined;
    editorType?: MailhubApi.EditorType | undefined;
    /** 비주얼 에디터 재구성용 소스 */
    editorSource?: (string | null) | undefined;
    /** 생성 일시 */
    createdAt?: string | undefined;
    /** 수정 일시 */
    updatedAt?: (string | null) | undefined;
}
