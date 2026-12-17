

export class CreateAdvancedAlarmConfigRequestBody {
    private 'is_enabled'?: boolean;
    private 'enterprise_project_id'?: string;
    public name?: string;
    private 'topic_urn'?: string;
    private 'is_notify_ddos'?: boolean;
    private 'is_notify_blackhole'?: boolean;
    public constructor(enterpriseProjectId?: string, name?: string, topicUrn?: string, isNotifyDdos?: boolean, isNotifyBlackhole?: boolean) { 
        this['enterprise_project_id'] = enterpriseProjectId;
        this['name'] = name;
        this['topic_urn'] = topicUrn;
        this['is_notify_ddos'] = isNotifyDdos;
        this['is_notify_blackhole'] = isNotifyBlackhole;
    }
    public withIsEnabled(isEnabled: boolean): CreateAdvancedAlarmConfigRequestBody {
        this['is_enabled'] = isEnabled;
        return this;
    }
    public set isEnabled(isEnabled: boolean  | undefined) {
        this['is_enabled'] = isEnabled;
    }
    public get isEnabled(): boolean | undefined {
        return this['is_enabled'];
    }
    public withEnterpriseProjectId(enterpriseProjectId: string): CreateAdvancedAlarmConfigRequestBody {
        this['enterprise_project_id'] = enterpriseProjectId;
        return this;
    }
    public set enterpriseProjectId(enterpriseProjectId: string  | undefined) {
        this['enterprise_project_id'] = enterpriseProjectId;
    }
    public get enterpriseProjectId(): string | undefined {
        return this['enterprise_project_id'];
    }
    public withName(name: string): CreateAdvancedAlarmConfigRequestBody {
        this['name'] = name;
        return this;
    }
    public withTopicUrn(topicUrn: string): CreateAdvancedAlarmConfigRequestBody {
        this['topic_urn'] = topicUrn;
        return this;
    }
    public set topicUrn(topicUrn: string  | undefined) {
        this['topic_urn'] = topicUrn;
    }
    public get topicUrn(): string | undefined {
        return this['topic_urn'];
    }
    public withIsNotifyDdos(isNotifyDdos: boolean): CreateAdvancedAlarmConfigRequestBody {
        this['is_notify_ddos'] = isNotifyDdos;
        return this;
    }
    public set isNotifyDdos(isNotifyDdos: boolean  | undefined) {
        this['is_notify_ddos'] = isNotifyDdos;
    }
    public get isNotifyDdos(): boolean | undefined {
        return this['is_notify_ddos'];
    }
    public withIsNotifyBlackhole(isNotifyBlackhole: boolean): CreateAdvancedAlarmConfigRequestBody {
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