import { InstallStatusEnum } from './InstallStatusEnum';


export class SkillInstallationItemVO {
    public id?: string;
    private 'instance_id'?: string;
    private 'instance_name'?: string;
    private 'skill_id'?: string;
    private 'display_name'?: string;
    public slug?: string;
    private 'package_id'?: string;
    public version?: string;
    private 'install_status'?: InstallStatusEnum;
    private 'installed_at'?: string;
    private 'last_error'?: string;
    public enabled?: boolean;
    public constructor() { 
    }
    public withId(id: string): SkillInstallationItemVO {
        this['id'] = id;
        return this;
    }
    public withInstanceId(instanceId: string): SkillInstallationItemVO {
        this['instance_id'] = instanceId;
        return this;
    }
    public set instanceId(instanceId: string  | undefined) {
        this['instance_id'] = instanceId;
    }
    public get instanceId(): string | undefined {
        return this['instance_id'];
    }
    public withInstanceName(instanceName: string): SkillInstallationItemVO {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: string  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): string | undefined {
        return this['instance_name'];
    }
    public withSkillId(skillId: string): SkillInstallationItemVO {
        this['skill_id'] = skillId;
        return this;
    }
    public set skillId(skillId: string  | undefined) {
        this['skill_id'] = skillId;
    }
    public get skillId(): string | undefined {
        return this['skill_id'];
    }
    public withDisplayName(displayName: string): SkillInstallationItemVO {
        this['display_name'] = displayName;
        return this;
    }
    public set displayName(displayName: string  | undefined) {
        this['display_name'] = displayName;
    }
    public get displayName(): string | undefined {
        return this['display_name'];
    }
    public withSlug(slug: string): SkillInstallationItemVO {
        this['slug'] = slug;
        return this;
    }
    public withPackageId(packageId: string): SkillInstallationItemVO {
        this['package_id'] = packageId;
        return this;
    }
    public set packageId(packageId: string  | undefined) {
        this['package_id'] = packageId;
    }
    public get packageId(): string | undefined {
        return this['package_id'];
    }
    public withVersion(version: string): SkillInstallationItemVO {
        this['version'] = version;
        return this;
    }
    public withInstallStatus(installStatus: InstallStatusEnum): SkillInstallationItemVO {
        this['install_status'] = installStatus;
        return this;
    }
    public set installStatus(installStatus: InstallStatusEnum  | undefined) {
        this['install_status'] = installStatus;
    }
    public get installStatus(): InstallStatusEnum | undefined {
        return this['install_status'];
    }
    public withInstalledAt(installedAt: string): SkillInstallationItemVO {
        this['installed_at'] = installedAt;
        return this;
    }
    public set installedAt(installedAt: string  | undefined) {
        this['installed_at'] = installedAt;
    }
    public get installedAt(): string | undefined {
        return this['installed_at'];
    }
    public withLastError(lastError: string): SkillInstallationItemVO {
        this['last_error'] = lastError;
        return this;
    }
    public set lastError(lastError: string  | undefined) {
        this['last_error'] = lastError;
    }
    public get lastError(): string | undefined {
        return this['last_error'];
    }
    public withEnabled(enabled: boolean): SkillInstallationItemVO {
        this['enabled'] = enabled;
        return this;
    }
}