

export class QuerySkillInstallationEventsReq {
    private 'instance_id'?: string;
    private 'skill_id'?: string;
    private 'package_id'?: string;
    public action?: QuerySkillInstallationEventsReqActionEnum | string;
    public result?: QuerySkillInstallationEventsReqResultEnum | string;
    private 'start_time'?: string;
    private 'end_time'?: string;
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withInstanceId(instanceId: string): QuerySkillInstallationEventsReq {
        this['instance_id'] = instanceId;
        return this;
    }
    public set instanceId(instanceId: string  | undefined) {
        this['instance_id'] = instanceId;
    }
    public get instanceId(): string | undefined {
        return this['instance_id'];
    }
    public withSkillId(skillId: string): QuerySkillInstallationEventsReq {
        this['skill_id'] = skillId;
        return this;
    }
    public set skillId(skillId: string  | undefined) {
        this['skill_id'] = skillId;
    }
    public get skillId(): string | undefined {
        return this['skill_id'];
    }
    public withPackageId(packageId: string): QuerySkillInstallationEventsReq {
        this['package_id'] = packageId;
        return this;
    }
    public set packageId(packageId: string  | undefined) {
        this['package_id'] = packageId;
    }
    public get packageId(): string | undefined {
        return this['package_id'];
    }
    public withAction(action: QuerySkillInstallationEventsReqActionEnum | string): QuerySkillInstallationEventsReq {
        this['action'] = action;
        return this;
    }
    public withResult(result: QuerySkillInstallationEventsReqResultEnum | string): QuerySkillInstallationEventsReq {
        this['result'] = result;
        return this;
    }
    public withStartTime(startTime: string): QuerySkillInstallationEventsReq {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: string  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): string | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: string): QuerySkillInstallationEventsReq {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: string  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): string | undefined {
        return this['end_time'];
    }
    public withOffset(offset: number): QuerySkillInstallationEventsReq {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): QuerySkillInstallationEventsReq {
        this['limit'] = limit;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum QuerySkillInstallationEventsReqActionEnum {
    INSTALL = 'INSTALL',
    UNINSTALL = 'UNINSTALL',
    UPGRADE = 'UPGRADE',
    ROLLBACK = 'ROLLBACK'
}
/**
    * @export
    * @enum {string}
    */
export enum QuerySkillInstallationEventsReqResultEnum {
    SUCCESS = 'SUCCESS',
    FAILED = 'FAILED'
}
