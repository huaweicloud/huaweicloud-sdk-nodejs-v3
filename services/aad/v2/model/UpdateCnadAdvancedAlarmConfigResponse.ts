
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateCnadAdvancedAlarmConfigResponse extends SdkResponse {
    private 'alarm_id'?: string;
    public name?: string;
    private 'is_enabled'?: boolean;
    private 'topic_urn'?: string;
    private 'enterprise_project_id'?: string;
    private 'update_time'?: number;
    private 'is_notify_ddos'?: boolean;
    private 'is_notify_blackhole'?: boolean;
    public constructor() { 
        super();
    }
    public withAlarmId(alarmId: string): UpdateCnadAdvancedAlarmConfigResponse {
        this['alarm_id'] = alarmId;
        return this;
    }
    public set alarmId(alarmId: string  | undefined) {
        this['alarm_id'] = alarmId;
    }
    public get alarmId(): string | undefined {
        return this['alarm_id'];
    }
    public withName(name: string): UpdateCnadAdvancedAlarmConfigResponse {
        this['name'] = name;
        return this;
    }
    public withIsEnabled(isEnabled: boolean): UpdateCnadAdvancedAlarmConfigResponse {
        this['is_enabled'] = isEnabled;
        return this;
    }
    public set isEnabled(isEnabled: boolean  | undefined) {
        this['is_enabled'] = isEnabled;
    }
    public get isEnabled(): boolean | undefined {
        return this['is_enabled'];
    }
    public withTopicUrn(topicUrn: string): UpdateCnadAdvancedAlarmConfigResponse {
        this['topic_urn'] = topicUrn;
        return this;
    }
    public set topicUrn(topicUrn: string  | undefined) {
        this['topic_urn'] = topicUrn;
    }
    public get topicUrn(): string | undefined {
        return this['topic_urn'];
    }
    public withEnterpriseProjectId(enterpriseProjectId: string): UpdateCnadAdvancedAlarmConfigResponse {
        this['enterprise_project_id'] = enterpriseProjectId;
        return this;
    }
    public set enterpriseProjectId(enterpriseProjectId: string  | undefined) {
        this['enterprise_project_id'] = enterpriseProjectId;
    }
    public get enterpriseProjectId(): string | undefined {
        return this['enterprise_project_id'];
    }
    public withUpdateTime(updateTime: number): UpdateCnadAdvancedAlarmConfigResponse {
        this['update_time'] = updateTime;
        return this;
    }
    public set updateTime(updateTime: number  | undefined) {
        this['update_time'] = updateTime;
    }
    public get updateTime(): number | undefined {
        return this['update_time'];
    }
    public withIsNotifyDdos(isNotifyDdos: boolean): UpdateCnadAdvancedAlarmConfigResponse {
        this['is_notify_ddos'] = isNotifyDdos;
        return this;
    }
    public set isNotifyDdos(isNotifyDdos: boolean  | undefined) {
        this['is_notify_ddos'] = isNotifyDdos;
    }
    public get isNotifyDdos(): boolean | undefined {
        return this['is_notify_ddos'];
    }
    public withIsNotifyBlackhole(isNotifyBlackhole: boolean): UpdateCnadAdvancedAlarmConfigResponse {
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