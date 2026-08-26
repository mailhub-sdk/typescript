import type * as MailhubApi from "../index.js";

/**
 * 발송 중인 캠페인의 실시간 통계
 */
export interface RunningCampaignStatsModel {
    /** 캠페인 ID */
    campaignId?: number | undefined;
    /** 캠페인 Code */
    campaignCode?: (string | null) | undefined;
    /** 캠페인 이름 */
    name?: (string | null) | undefined;
    status?: MailhubApi.CampaignStatus | undefined;
    /** 발송 대상 수 */
    toSend?: number | undefined;
    /** 발송 완료 수 */
    sent?: number | undefined;
    /** 초당 발송 속도 */
    sendRate?: number | undefined;
    /** 분당 발송 속도 */
    sendRatePerMinute?: number | undefined;
    /** 남은 발송 대상 수 */
    remaining?: number | undefined;
    /** 예상 잔여 발송 시간 (초) */
    estimatedRemainingSeconds?: (number | null) | undefined;
    /** 발송 지연/중단 사유 코드 */
    runtimeReason?: (string | null) | undefined;
    /** 발송 지연/중단 사유 메시지 */
    runtimeMessage?: (string | null) | undefined;
}
