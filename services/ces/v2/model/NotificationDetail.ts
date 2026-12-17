import { NotificationConfig } from './NotificationConfig';


export class NotificationDetail {
    private 'notification_enabled'?: boolean;
    private 'notification_manner'?: NotificationDetailNotificationMannerEnum | string;
    private 'notification_policy_ids'?: Array<string>;
    private 'notification_group_config'?: NotificationConfig;
    private 'topic_subscription_config'?: NotificationConfig;
    public constructor(notificationEnabled?: boolean) { 
        this['notification_enabled'] = notificationEnabled;
    }
    public withNotificationEnabled(notificationEnabled: boolean): NotificationDetail {
        this['notification_enabled'] = notificationEnabled;
        return this;
    }
    public set notificationEnabled(notificationEnabled: boolean  | undefined) {
        this['notification_enabled'] = notificationEnabled;
    }
    public get notificationEnabled(): boolean | undefined {
        return this['notification_enabled'];
    }
    public withNotificationManner(notificationManner: NotificationDetailNotificationMannerEnum | string): NotificationDetail {
        this['notification_manner'] = notificationManner;
        return this;
    }
    public set notificationManner(notificationManner: NotificationDetailNotificationMannerEnum | string  | undefined) {
        this['notification_manner'] = notificationManner;
    }
    public get notificationManner(): NotificationDetailNotificationMannerEnum | string | undefined {
        return this['notification_manner'];
    }
    public withNotificationPolicyIds(notificationPolicyIds: Array<string>): NotificationDetail {
        this['notification_policy_ids'] = notificationPolicyIds;
        return this;
    }
    public set notificationPolicyIds(notificationPolicyIds: Array<string>  | undefined) {
        this['notification_policy_ids'] = notificationPolicyIds;
    }
    public get notificationPolicyIds(): Array<string> | undefined {
        return this['notification_policy_ids'];
    }
    public withNotificationGroupConfig(notificationGroupConfig: NotificationConfig): NotificationDetail {
        this['notification_group_config'] = notificationGroupConfig;
        return this;
    }
    public set notificationGroupConfig(notificationGroupConfig: NotificationConfig  | undefined) {
        this['notification_group_config'] = notificationGroupConfig;
    }
    public get notificationGroupConfig(): NotificationConfig | undefined {
        return this['notification_group_config'];
    }
    public withTopicSubscriptionConfig(topicSubscriptionConfig: NotificationConfig): NotificationDetail {
        this['topic_subscription_config'] = topicSubscriptionConfig;
        return this;
    }
    public set topicSubscriptionConfig(topicSubscriptionConfig: NotificationConfig  | undefined) {
        this['topic_subscription_config'] = topicSubscriptionConfig;
    }
    public get topicSubscriptionConfig(): NotificationConfig | undefined {
        return this['topic_subscription_config'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum NotificationDetailNotificationMannerEnum {
    NOTIFICATION_POLICY = 'NOTIFICATION_POLICY',
    NOTIFICATION_GROUP = 'NOTIFICATION_GROUP',
    TOPIC_SUBSCRIPTION = 'TOPIC_SUBSCRIPTION'
}
