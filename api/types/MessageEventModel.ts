import type * as MailhubApi from "../index.js";

/**
 * 메시지 타임라인의 이벤트 하나
 */
export interface MessageEventModel {
    type?: MailhubApi.MessageEventType | undefined;
    /** 발생 일시 */
    occurredAt?: string | undefined;
    /** 클릭한 링크 (Clicked일 때만 유효) */
    url?: (string | null) | undefined;
    /** 상세 사유 (Bounced/Failed/Held일 때 오류 메시지) */
    detail?: (string | null) | undefined;
}
