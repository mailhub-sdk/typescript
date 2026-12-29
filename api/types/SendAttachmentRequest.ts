export interface SendAttachmentRequest {
    /** 파일 이름 */
    fileName?: string | undefined;
    /** 파일 내용 (Base64) */
    content?: string | undefined;
}
