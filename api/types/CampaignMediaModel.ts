/**
 * 캠페인에 첨부된 미디어 정보
 */
export interface CampaignMediaModel {
    /** 원본 미디어 Code */
    mediaCode?: (string | null) | undefined;
    /** 파일명 */
    fileName?: (string | null) | undefined;
    /** 콘텐츠 타입 */
    contentType?: (string | null) | undefined;
    /** 파일 크기 (바이트) */
    size?: (number | null) | undefined;
    /** 생성 일시 */
    createdAt?: (string | null) | undefined;
}
