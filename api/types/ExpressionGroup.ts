/** 템플릿 치환 표현식 분류 */
export const ExpressionGroup = {
    Contact: "Contact",
    Campaign: "Campaign",
    Link: "Link",
} as const;
export type ExpressionGroup = (typeof ExpressionGroup)[keyof typeof ExpressionGroup];
