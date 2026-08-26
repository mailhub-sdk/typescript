/**
 * 미디어 정보
 */
export interface MediaModel {
    /** 미디어 GUID */
    guid?: string | undefined;
    /** 미디어 코드 */
    code?: (string | null) | undefined;
    /** 저장소 제공자 */
    provider?: (string | null) | undefined;
    /** 업로드된 원본 파일명 */
    originalFileName?: (string | null) | undefined;
    /** 저장소에 저장된 파일명 */
    storedFileName?: (string | null) | undefined;
    /** 콘텐츠 타입 */
    contentType?: (string | null) | undefined;
    /** 파일 크기 (바이트) */
    size?: number | undefined;
    /** 저장소 경로 */
    storagePath?: (string | null) | undefined;
    /** 인증 없이 접근 가능한 공개 URL (이메일 본문 등에 바로 삽입 가능) */
    url?: (string | null) | undefined;
    /** 생성 일시 */
    createdAt?: string | undefined;
}
