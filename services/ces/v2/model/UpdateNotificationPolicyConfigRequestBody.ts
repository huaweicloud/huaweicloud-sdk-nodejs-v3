

export class UpdateNotificationPolicyConfigRequestBody {
    private 'alarm_action_enabled'?: boolean;
    private 'notification_policy_ids'?: Array<string>;
    public constructor(alarmActionEnabled?: boolean, notificationPolicyIds?: Array<string>) { 
        this['alarm_action_enabled'] = alarmActionEnabled;
        this['notification_policy_ids'] = notificationPolicyIds;
    }
    public withAlarmActionEnabled(alarmActionEnabled: boolean): UpdateNotificationPolicyConfigRequestBody {
        this['alarm_action_enabled'] = alarmActionEnabled;
        return this;
    }
    public set alarmActionEnabled(alarmActionEnabled: boolean  | undefined) {
        this['alarm_action_enabled'] = alarmActionEnabled;
    }
    public get alarmActionEnabled(): boolean | undefined {
        return this['alarm_action_enabled'];
    }
    public withNotificationPolicyIds(notificationPolicyIds: Array<string>): UpdateNotificationPolicyConfigRequestBody {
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