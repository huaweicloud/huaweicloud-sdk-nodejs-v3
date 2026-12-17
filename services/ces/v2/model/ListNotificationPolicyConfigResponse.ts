
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListNotificationPolicyConfigResponse extends SdkResponse {
    private 'alarm_action_enabled'?: boolean;
    private 'notification_policy_ids'?: Array<string>;
    public constructor() { 
        super();
    }
    public withAlarmActionEnabled(alarmActionEnabled: boolean): ListNotificationPolicyConfigResponse {
        this['alarm_action_enabled'] = alarmActionEnabled;
        return this;
    }
    public set alarmActionEnabled(alarmActionEnabled: boolean  | undefined) {
        this['alarm_action_enabled'] = alarmActionEnabled;
    }
    public get alarmActionEnabled(): boolean | undefined {
        return this['alarm_action_enabled'];
    }
    public withNotificationPolicyIds(notificationPolicyIds: Array<string>): ListNotificationPolicyConfigResponse {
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