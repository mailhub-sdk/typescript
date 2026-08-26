import type * as MailhubApi from "../index.js";

/**
 * 템플릿에서 사용 가능한 치환 표현식 정보
 */
export interface TemplateExpressionModel {
    /** 표현식 키 */
    key?: (string | null) | undefined;
    /** 표시 이름 */
    label?: (string | null) | undefined;
    /** 설명 */
    description?: (string | null) | undefined;
    group?: MailhubApi.ExpressionGroup | undefined;
}
