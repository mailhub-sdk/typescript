/**
 * @example
 *     {
 *         code: "code"
 *     }
 */
export interface AddCampaignMediaByCodeRequest {
    code: string;
    /** 첨부할 미디어 Code */
    mediaCode?: string | null;
}
