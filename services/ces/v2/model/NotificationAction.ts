

export class NotificationAction {
    public type?: NotificationActionTypeEnum | string;
    private 'notification_list'?: Array<string>;
    public constructor(type?: string, notificationList?: Array<string>) { 
        this['type'] = type;
        this['notification_list'] = notificationList;
    }
    public withType(type: NotificationActionTypeEnum | string): NotificationAction {
        this['type'] = type;
        return this;
    }
    public withNotificationList(notificationList: Array<string>): NotificationAction {
        this['notification_list'] = notificationList;
        return this;
    }
    public set notificationList(notificationList: Array<string>  | undefined) {
        this['notification_list'] = notificationList;
    }
    public get notificationList(): Array<string> | undefined {
        return this['notification_list'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum NotificationActionTypeEnum {
    NOTIFICATION = 'notification',
    CONTACT = 'contact'
}
