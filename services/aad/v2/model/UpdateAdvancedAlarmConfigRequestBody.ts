

export class UpdateAdvancedAlarmConfigRequestBody {
    private 'is_enabled'?: boolean;
    public name?: string;
    private 'topic_urn'?: string;
    private 'is_notify_ddos'?: boolean;
    private 'is_notify_blackhole'?: boolean;
    public constructor() { 
    }
    public withIsEnabled(isEnabled: boolean): UpdateAdvancedAlarmConfigRequestBody {
        this['is_enabled'] = isEnabled;
        return this;
    }
    public set isEnabled(isEnabled: boolean  | undefined) {
        this['is_enabled'] = isEnabled;
    }
    public get isEnabled(): boolean | undefined {
        return this['is_enabled'];
    }
    public withName(name: string): UpdateAdvancedAlarmConfigRequestBody {
        this['name'] = name;
        return this;
    }
    public withTopicUrn(topicUrn: string): UpdateAdvancedAlarmConfigRequestBody {
        this['topic_urn'] = topicUrn;
        return this;
    }
    public set topicUrn(topicUrn: string  | undefined) {
        this['topic_urn'] = topicUrn;
    }
    public get topicUrn(): string | undefined {
        return this['topic_urn'];
    }
    public withIsNotifyDdos(isNotifyDdos: boolean): UpdateAdvancedAlarmConfigRequestBody {
        this['is_notify_ddos'] = isNotifyDdos;
        return this;
    }
    public set isNotifyDdos(isNotifyDdos: boolean  | undefined) {
        this['is_notify_ddos'] = isNotifyDdos;
    }
    public get isNotifyDdos(): boolean | undefined {
        return this['is_notify_ddos'];
    }
    public withIsNotifyBlackhole(isNotifyBlackhole: boolean): UpdateAdvancedAlarmConfigRequestBody {
        this['is_notify_blackhole'] = isNotifyBlackhole;
        return this;
    }
    public set isNotifyBlackhole(isNotifyBlackhole: boolean  | undefined) {
        this['is_notify_blackhole'] = isNotifyBlackhole;
    }
    public get isNotifyBlackhole(): boolean | undefined {
        return this['is_notify_blackhole'];
    }
}