import { NotificationAction } from './NotificationAction';
import { NotificationTemplateInfo } from './NotificationTemplateInfo';


export class NotificationConfig {
    private 'notification_action_types'?: Array<NotificationConfigNotificationActionTypesEnum> | Array<string>;
    private 'validate_start_time'?: string;
    private 'validate_end_time'?: string;
    private 'effective_timezone'?: string;
    private 'notification_actions'?: Array<NotificationAction>;
    private 'notification_template_info'?: NotificationTemplateInfo;
    public constructor() { 
    }
    public withNotificationActionTypes(notificationActionTypes: Array<NotificationConfigNotificationActionTypesEnum> | Array<string>): NotificationConfig {
        this['notification_action_types'] = notificationActionTypes;
        return this;
    }
    public set notificationActionTypes(notificationActionTypes: Array<NotificationConfigNotificationActionTypesEnum> | Array<string>  | undefined) {
        this['notification_action_types'] = notificationActionTypes;
    }
    public get notificationActionTypes(): Array<NotificationConfigNotificationActionTypesEnum> | Array<string> | undefined {
        return this['notification_action_types'];
    }
    public withValidateStartTime(validateStartTime: string): NotificationConfig {
        this['validate_start_time'] = validateStartTime;
        return this;
    }
    public set validateStartTime(validateStartTime: string  | undefined) {
        this['validate_start_time'] = validateStartTime;
    }
    public get validateStartTime(): string | undefined {
        return this['validate_start_time'];
    }
    public withValidateEndTime(validateEndTime: string): NotificationConfig {
        this['validate_end_time'] = validateEndTime;
        return this;
    }
    public set validateEndTime(validateEndTime: string  | undefined) {
        this['validate_end_time'] = validateEndTime;
    }
    public get validateEndTime(): string | undefined {
        return this['validate_end_time'];
    }
    public withEffectiveTimezone(effectiveTimezone: string): NotificationConfig {
        this['effective_timezone'] = effectiveTimezone;
        return this;
    }
    public set effectiveTimezone(effectiveTimezone: string  | undefined) {
        this['effective_timezone'] = effectiveTimezone;
    }
    public get effectiveTimezone(): string | undefined {
        return this['effective_timezone'];
    }
    public withNotificationActions(notificationActions: Array<NotificationAction>): NotificationConfig {
        this['notification_actions'] = notificationActions;
        return this;
    }
    public set notificationActions(notificationActions: Array<NotificationAction>  | undefined) {
        this['notification_actions'] = notificationActions;
    }
    public get notificationActions(): Array<NotificationAction> | undefined {
        return this['notification_actions'];
    }
    public withNotificationTemplateInfo(notificationTemplateInfo: NotificationTemplateInfo): NotificationConfig {
        this['notification_template_info'] = notificationTemplateInfo;
        return this;
    }
    public set notificationTemplateInfo(notificationTemplateInfo: NotificationTemplateInfo  | undefined) {
        this['notification_template_info'] = notificationTemplateInfo;
    }
    public get notificationTemplateInfo(): NotificationTemplateInfo | undefined {
        return this['notification_template_info'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum NotificationConfigNotificationActionTypesEnum {
    ALARM = 'alarm',
    OK = 'ok'
}
