

export class SkillInstallationEventItemVO {
    public id?: string;
    private 'instance_id'?: string;
    private 'instance_name'?: string;
    private 'skill_id'?: string;
    private 'display_name'?: string;
    public slug?: string;
    public action?: string;
    public result?: string;
    private 'from_package_id'?: string;
    private 'from_version'?: string;
    private 'to_package_id'?: string;
    public version?: string;
    private 'error_message'?: string;
    private 'operated_by'?: string;
    private 'operated_role'?: string;
    private 'operated_at'?: string;
    private 'finished_at'?: string;
    public constructor() { 
    }
    public withId(id: string): SkillInstallationEventItemVO {
        this['id'] = id;
        return this;
    }
    public withInstanceId(instanceId: string): SkillInstallationEventItemVO {
        this['instance_id'] = instanceId;
        return this;
    }
    public set instanceId(instanceId: string  | undefined) {
        this['instance_id'] = instanceId;
    }
    public get instanceId(): string | undefined {
        return this['instance_id'];
    }
    public withInstanceName(instanceName: string): SkillInstallationEventItemVO {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: string  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): string | undefined {
        return this['instance_name'];
    }
    public withSkillId(skillId: string): SkillInstallationEventItemVO {
        this['skill_id'] = skillId;
        return this;
    }
    public set skillId(skillId: string  | undefined) {
        this['skill_id'] = skillId;
    }
    public get skillId(): string | undefined {
        return this['skill_id'];
    }
    public withDisplayName(displayName: string): SkillInstallationEventItemVO {
        this['display_name'] = displayName;
        return this;
    }
    public set displayName(displayName: string  | undefined) {
        this['display_name'] = displayName;
    }
    public get displayName(): string | undefined {
        return this['display_name'];
    }
    public withSlug(slug: string): SkillInstallationEventItemVO {
        this['slug'] = slug;
        return this;
    }
    public withAction(action: string): SkillInstallationEventItemVO {
        this['action'] = action;
        return this;
    }
    public withResult(result: string): SkillInstallationEventItemVO {
        this['result'] = result;
        return this;
    }
    public withFromPackageId(fromPackageId: string): SkillInstallationEventItemVO {
        this['from_package_id'] = fromPackageId;
        return this;
    }
    public set fromPackageId(fromPackageId: string  | undefined) {
        this['from_package_id'] = fromPackageId;
    }
    public get fromPackageId(): string | undefined {
        return this['from_package_id'];
    }
    public withFromVersion(fromVersion: string): SkillInstallationEventItemVO {
        this['from_version'] = fromVersion;
        return this;
    }
    public set fromVersion(fromVersion: string  | undefined) {
        this['from_version'] = fromVersion;
    }
    public get fromVersion(): string | undefined {
        return this['from_version'];
    }
    public withToPackageId(toPackageId: string): SkillInstallationEventItemVO {
        this['to_package_id'] = toPackageId;
        return this;
    }
    public set toPackageId(toPackageId: string  | undefined) {
        this['to_package_id'] = toPackageId;
    }
    public get toPackageId(): string | undefined {
        return this['to_package_id'];
    }
    public withVersion(version: string): SkillInstallationEventItemVO {
        this['version'] = version;
        return this;
    }
    public withErrorMessage(errorMessage: string): SkillInstallationEventItemVO {
        this['error_message'] = errorMessage;
        return this;
    }
    public set errorMessage(errorMessage: string  | undefined) {
        this['error_message'] = errorMessage;
    }
    public get errorMessage(): string | undefined {
        return this['error_message'];
    }
    public withOperatedBy(operatedBy: string): SkillInstallationEventItemVO {
        this['operated_by'] = operatedBy;
        return this;
    }
    public set operatedBy(operatedBy: string  | undefined) {
        this['operated_by'] = operatedBy;
    }
    public get operatedBy(): string | undefined {
        return this['operated_by'];
    }
    public withOperatedRole(operatedRole: string): SkillInstallationEventItemVO {
        this['operated_role'] = operatedRole;
        return this;
    }
    public set operatedRole(operatedRole: string  | undefined) {
        this['operated_role'] = operatedRole;
    }
    public get operatedRole(): string | undefined {
        return this['operated_role'];
    }
    public withOperatedAt(operatedAt: string): SkillInstallationEventItemVO {
        this['operated_at'] = operatedAt;
        return this;
    }
    public set operatedAt(operatedAt: string  | undefined) {
        this['operated_at'] = operatedAt;
    }
    public get operatedAt(): string | undefined {
        return this['operated_at'];
    }
    public withFinishedAt(finishedAt: string): SkillInstallationEventItemVO {
        this['finished_at'] = finishedAt;
        return this;
    }
    public set finishedAt(finishedAt: string  | undefined) {
        this['finished_at'] = finishedAt;
    }
    public get finishedAt(): string | undefined {
        return this['finished_at'];
    }
}