import { InstallStatusEnum } from './InstallStatusEnum';


export class QuerySkillInstallationsReq {
    private 'instance_id'?: string;
    private 'skill_id'?: string;
    private 'package_id'?: string;
    private 'install_status'?: InstallStatusEnum;
    private 'start_time'?: string;
    private 'end_time'?: string;
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withInstanceId(instanceId: string): QuerySkillInstallationsReq {
        this['instance_id'] = instanceId;
        return this;
    }
    public set instanceId(instanceId: string  | undefined) {
        this['instance_id'] = instanceId;
    }
    public get instanceId(): string | undefined {
        return this['instance_id'];
    }
    public withSkillId(skillId: string): QuerySkillInstallationsReq {
        this['skill_id'] = skillId;
        return this;
    }
    public set skillId(skillId: string  | undefined) {
        this['skill_id'] = skillId;
    }
    public get skillId(): string | undefined {
        return this['skill_id'];
    }
    public withPackageId(packageId: string): QuerySkillInstallationsReq {
        this['package_id'] = packageId;
        return this;
    }
    public set packageId(packageId: string  | undefined) {
        this['package_id'] = packageId;
    }
    public get packageId(): string | undefined {
        return this['package_id'];
    }
    public withInstallStatus(installStatus: InstallStatusEnum): QuerySkillInstallationsReq {
        this['install_status'] = installStatus;
        return this;
    }
    public set installStatus(installStatus: InstallStatusEnum  | undefined) {
        this['install_status'] = installStatus;
    }
    public get installStatus(): InstallStatusEnum | undefined {
        return this['install_status'];
    }
    public withStartTime(startTime: string): QuerySkillInstallationsReq {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: string  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): string | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: string): QuerySkillInstallationsReq {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: string  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): string | undefined {
        return this['end_time'];
    }
    public withOffset(offset: number): QuerySkillInstallationsReq {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): QuerySkillInstallationsReq {
        this['limit'] = limit;
        return this;
    }
}