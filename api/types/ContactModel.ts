export interface ContactModel {
    /** 연락처 ID */
    id?: number | undefined;
    /** 이메일 */
    email?: string | undefined;
    /** 이름 */
    name?: (string | null) | undefined;
    /** 속성 값 (key: 값) */
    fields?: Record<string, unknown> | undefined;
    /** 수신 거부 시각 */
    unsubscribedAt?: (string | null) | undefined;
    /** 생성 시각 */
    createdAt?: string | undefined;
}
