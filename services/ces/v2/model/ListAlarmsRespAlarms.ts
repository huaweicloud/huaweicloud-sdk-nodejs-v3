import { AlarmTypeResp } from './AlarmTypeResp';
import { NoDataProcessingMode } from './NoDataProcessingMode';
import { NotificationResp } from './NotificationResp';
import { OneClickAlarmPolicyResp } from './OneClickAlarmPolicyResp';
import { ResourcesInListResp } from './ResourcesInListResp';


export class ListAlarmsRespAlarms {
    private 'alarm_id'?: string;
    public name?: string;
    public description?: string;
    public namespace?: string;
    public policies?: Array<OneClickAlarmPolicyResp>;
    public resources?: Array<ResourcesInListResp>;
    public type?: AlarmTypeResp;
    public enabled?: boolean;
    private 'ignore_insufficient_data'?: boolean;
    private 'no_data_processing_mode'?: NoDataProcessingMode;
    private 'notification_enabled'?: boolean;
    private 'alarm_notifications'?: Array<NotificationResp>;
    private 'ok_notifications'?: Array<NotificationResp>;
    private 'notification_begin_time'?: string;
    private 'notification_end_time'?: string;
    private 'effective_timezone'?: string;
    private 'notification_manner'?: ListAlarmsRespAlarmsNotificationMannerEnum | string;
    private 'notification_policy_ids'?: Array<string>;
    public constructor() { 
    }
    public withAlarmId(alarmId: string): ListAlarmsRespAlarms {
        this['alarm_id'] = alarmId;
        return this;
    }
    public set alarmId(alarmId: string  | undefined) {
        this['alarm_id'] = alarmId;
    }
    public get alarmId(): string | undefined {
        return this['alarm_id'];
    }
    public withName(name: string): ListAlarmsRespAlarms {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): ListAlarmsRespAlarms {
        this['description'] = description;
        return this;
    }
    public withNamespace(namespace: string): ListAlarmsRespAlarms {
        this['namespace'] = namespace;
        return this;
    }
    public withPolicies(policies: Array<OneClickAlarmPolicyResp>): ListAlarmsRespAlarms {
        this['policies'] = policies;
        return this;
    }
    public withResources(resources: Array<ResourcesInListResp>): ListAlarmsRespAlarms {
        this['resources'] = resources;
        return this;
    }
    public withType(type: AlarmTypeResp): ListAlarmsRespAlarms {
        this['type'] = type;
        return this;
    }
    public withEnabled(enabled: boolean): ListAlarmsRespAlarms {
        this['enabled'] = enabled;
        return this;
    }
    public withIgnoreInsufficientData(ignoreInsufficientData: boolean): ListAlarmsRespAlarms {
        this['ignore_insufficient_data'] = ignoreInsufficientData;
        return this;
    }
    public set ignoreInsufficientData(ignoreInsufficientData: boolean  | undefined) {
        this['ignore_insufficient_data'] = ignoreInsufficientData;
    }
    public get ignoreInsufficientData(): boolean | undefined {
        return this['ignore_insufficient_data'];
    }
    public withNoDataProcessingMode(noDataProcessingMode: NoDataProcessingMode): ListAlarmsRespAlarms {
        this['no_data_processing_mode'] = noDataProcessingMode;
        return this;
    }
    public set noDataProcessingMode(noDataProcessingMode: NoDataProcessingMode  | undefined) {
        this['no_data_processing_mode'] = noDataProcessingMode;
    }
    public get noDataProcessingMode(): NoDataProcessingMode | undefined {
        return this['no_data_processing_mode'];
    }
    public withNotificationEnabled(notificationEnabled: boolean): ListAlarmsRespAlarms {
        this['notification_enabled'] = notificationEnabled;
        return this;
    }
    public set notificationEnabled(notificationEnabled: boolean  | undefined) {
        this['notification_enabled'] = notificationEnabled;
    }
    public get notificationEnabled(): boolean | undefined {
        return this['notification_enabled'];
    }
    public withAlarmNotifications(alarmNotifications: Array<NotificationResp>): ListAlarmsRespAlarms {
        this['alarm_notifications'] = alarmNotifications;
        return this;
    }
    public set alarmNotifications(alarmNotifications: Array<NotificationResp>  | undefined) {
        this['alarm_notifications'] = alarmNotifications;
    }
    public get alarmNotifications(): Array<NotificationResp> | undefined {
        return this['alarm_notifications'];
    }
    public withOkNotifications(okNotifications: Array<NotificationResp>): ListAlarmsRespAlarms {
        this['ok_notifications'] = okNotifications;
        return this;
    }
    public set okNotifications(okNotifications: Array<NotificationResp>  | undefined) {
        this['ok_notifications'] = okNotifications;
    }
    public get okNotifications(): Array<NotificationResp> | undefined {
        return this['ok_notifications'];
    }
    public withNotificationBeginTime(notificationBeginTime: string): ListAlarmsRespAlarms {
        this['notification_begin_time'] = notificationBeginTime;
        return this;
    }
    public set notificationBeginTime(notificationBeginTime: string  | undefined) {
        this['notification_begin_time'] = notificationBeginTime;
    }
    public get notificationBeginTime(): string | undefined {
        return this['notification_begin_time'];
    }
    public withNotificationEndTime(notificationEndTime: string): ListAlarmsRespAlarms {
        this['notification_end_time'] = notificationEndTime;
        return this;
    }
    public set notificationEndTime(notificationEndTime: string  | undefined) {
        this['notification_end_time'] = notificationEndTime;
    }
    public get notificationEndTime(): string | undefined {
        return this['notification_end_time'];
    }
    public withEffectiveTimezone(effectiveTimezone: string): ListAlarmsRespAlarms {
        this['effective_timezone'] = effectiveTimezone;
        return this;
    }
    public set effectiveTimezone(effectiveTimezone: string  | undefined) {
        this['effective_timezone'] = effectiveTimezone;
    }
    public get effectiveTimezone(): string | undefined {
        return this['effective_timezone'];
    }
    public withNotificationManner(notificationManner: ListAlarmsRespAlarmsNotificationMannerEnum | string): ListAlarmsRespAlarms {
        this['notification_manner'] = notificationManner;
        return this;
    }
    public set notificationManner(notificationManner: ListAlarmsRespAlarmsNotificationMannerEnum | string  | undefined) {
        this['notification_manner'] = notificationManner;
    }
    public get notificationManner(): ListAlarmsRespAlarmsNotificationMannerEnum | string | undefined {
        return this['notification_manner'];
    }
    public withNotificationPolicyIds(notificationPolicyIds: Array<string>): ListAlarmsRespAlarms {
        this['notification_policy_ids'] = notificationPolicyIds;
        return this;
    }
    public set notificationPolicyIds(notificationPolicyIds: Array<string>  | undefined) {
        this['notification_policy_ids'] = notificationPolicyIds;
    }
    public get notificationPolicyIds(): Array<string> | undefined {
        return this['notification_policy_ids'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListAlarmsRespAlarmsNotificationMannerEnum {
    NOTIFICATION_GROUP = 'NOTIFICATION_GROUP',
    TOPIC_SUBSCRIPTION = 'TOPIC_SUBSCRIPTION',
    NOTIFICATION_POLICY = 'NOTIFICATION_POLICY'
}
