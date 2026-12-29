export interface SendUsageModel {
    /** 하루 발송 한도 (한국 시간 자정에 다시 채워짐) */
    dailyLimit?: number | undefined;
    /** 오늘 쓴 발송량 (오늘 나갈 예약 메일 포함) */
    usedToday?: number | undefined;
}
