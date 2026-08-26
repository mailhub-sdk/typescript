/**
 * @example
 *     {
 *         code: "code"
 *     }
 */
export interface TestCampaignByCodeRequest {
    code: string;
    /** 캠페인 이름 */
    name?: string | null;
    /** 메일 제목 */
    subject?: string | null;
    /** 발신 이메일 주소 */
    fromEmail?: string | null;
    /** 메일 본문 */
    body?: string | null;
    /** 사용할 템플릿 Code */
    templateCode?: string | null;
    /** 테스트 발송 대상 이메일 목록 */
    contacts?: string[] | null;
}
