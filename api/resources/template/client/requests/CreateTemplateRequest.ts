import type * as MailhubApi from "../../../../index.js";

/**
 * @example
 *     {}
 */
export interface CreateTemplateRequest {
    /** 템플릿 이름 */
    name?: string | null;
    /** 템플릿 본문 */
    body?: string | null;
    editorType?: MailhubApi.EditorType;
    /** 에디터 소스 */
    editorSource?: string | null;
}
