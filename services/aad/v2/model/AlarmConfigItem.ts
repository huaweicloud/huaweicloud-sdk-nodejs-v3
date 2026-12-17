

export class AlarmConfigItem {
    private 'alarm_id'?: string;
    public name?: string;
    private 'is_enabled'?: boolean;
    private 'topic_urn'?: string;
    private 'enterprise_project_id'?: string;
    private 'update_time'?: number;
    private 'is_notify_ddos'?: boolean;
    private 'is_notify_blackhole'?: boolean;
    public constructor(alarmId?: string, name?: string, isEnabled?: boolean, topicUrn?: string, enterpriseProjectId?: string, updateTime?: number, isNotifyDdos?: boolean, isNotifyBlackhole?: boolean) { 
        this['alarm_id'] = alarmId;
        this['name'] = name;
        this['is_enabled'] = isEnabled;
        this['topic_urn'] = topicUrn;
        this['enterprise_project_id'] = enterpriseProjectId;
        this['update_time'] = updateTime;
        this['is_notify_ddos'] = isNotifyDdos;
        this['is_notify_blackhole'] = isNotifyBlackhole;
    }
    public withAlarmId(alarmId: string): AlarmConfigItem {
        this['alarm_id'] = alarmId;
        return this;
    }
    public set alarmId(alarmId: string  | undefined) {
        this['alarm_id'] = alarmId;
    }
    public get alarmId(): string | undefined {
        return this['alarm_id'];
    }
    public withName(name: string): AlarmConfigItem {
        this['name'] = name;
        return this;
    }
    public withIsEnabled(isEnabled: boolean): AlarmConfigItem {
        this['is_enabled'] = isEnabled;
        return this;
    }
    public set isEnabled(isEnabled: boolean  | undefined) {
        this['is_enabled'] = isEnabled;
    }
    public get isEnabled(): boolean | undefined {
        return this['is_enabled'];
    }
    public withTopicUrn(topicUrn: string): AlarmConfigItem {
        this['topic_urn'] = topicUrn;
        return this;
    }
    public set topicUrn(topicUrn: string  | undefined) {
        this['topic_urn'] = topicUrn;
    }
    public get topicUrn(): string | undefined {
        return this['topic_urn'];
    }
    public withEnterpriseProjectId(enterpriseProjectId: string): AlarmConfigItem {
        this['enterprise_project_id'] = enterpriseProjectId;
        return this;
    }
    public set enterpriseProjectId(enterpriseProjectId: string  | undefined) {
        this['enterprise_project_id'] = enterpriseProjectId;
    }
    public get enterpriseProjectId(): string | undefined {
        return this['enterprise_project_id'];
    }
    public withUpdateTime(updateTime: number): AlarmConfigItem {
        this['update_time'] = updateTime;
        return this;
    }
    public set updateTime(updateTime: number  | undefined) {
        this['update_time'] = updateTime;
    }
    public get updateTime(): number | undefined {
        return this['update_time'];
    }
    public withIsNotifyDdos(isNotifyDdos: boolean): AlarmConfigItem {
        this['is_notify_ddos'] = isNotifyDdos;
        return this;
    }
    public set isNotifyDdos(isNotifyDdos: boolean  | undefined) {
        this['is_notify_ddos'] = isNotifyDdos;
    }
    public get isNotifyDdos(): boolean | undefined {
        return this['is_notify_ddos'];
    }
    public withIsNotifyBlackhole(isNotifyBlackhole: boolean): AlarmConfigItem {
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