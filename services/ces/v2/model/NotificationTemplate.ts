

export class NotificationTemplate {
    private 'notice_type'?: NotificationTemplateNoticeTypeEnum | string;
    private 'alarm_notification_template_id'?: string;
    public constructor(noticeType?: string, alarmNotificationTemplateId?: string) { 
        this['notice_type'] = noticeType;
        this['alarm_notification_template_id'] = alarmNotificationTemplateId;
    }
    public withNoticeType(noticeType: NotificationTemplateNoticeTypeEnum | string): NotificationTemplate {
        this['notice_type'] = noticeType;
        return this;
    }
    public set noticeType(noticeType: NotificationTemplateNoticeTypeEnum | string  | undefined) {
        this['notice_type'] = noticeType;
    }
    public get noticeType(): NotificationTemplateNoticeTypeEnum | string | undefined {
        return this['notice_type'];
    }
    public withAlarmNotificationTemplateId(alarmNotificationTemplateId: string): NotificationTemplate {
        this['alarm_notification_template_id'] = alarmNotificationTemplateId;
        return this;
    }
    public set alarmNotificationTemplateId(alarmNotificationTemplateId: string  | undefined) {
        this['alarm_notification_template_id'] = alarmNotificationTemplateId;
    }
    public get alarmNotificationTemplateId(): string | undefined {
        return this['alarm_notification_template_id'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum NotificationTemplateNoticeTypeEnum {
    SMS = 'sms',
    EMAIL = 'email',
    HTTP_S = 'http(s)',
    SMN = 'smn',
    WELINK = 'welink',
    DINGDING = 'dingding',
    WECHAT = 'wechat',
    FEISHU = 'feishu'
}
