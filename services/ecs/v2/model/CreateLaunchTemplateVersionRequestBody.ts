import { CreateLaunchTemplateVersionRequestBodyLaunchTemplateVersion } from './CreateLaunchTemplateVersionRequestBodyLaunchTemplateVersion';


export class CreateLaunchTemplateVersionRequestBody {
    private 'launch_template_id'?: string;
    private 'launch_template_version'?: CreateLaunchTemplateVersionRequestBodyLaunchTemplateVersion;
    private 'dry_run'?: boolean;
    public constructor(launchTemplateId?: string, launchTemplateVersion?: CreateLaunchTemplateVersionRequestBodyLaunchTemplateVersion) { 
        this['launch_template_id'] = launchTemplateId;
        this['launch_template_version'] = launchTemplateVersion;
    }
    public withLaunchTemplateId(launchTemplateId: string): CreateLaunchTemplateVersionRequestBody {
        this['launch_template_id'] = launchTemplateId;
        return this;
    }
    public set launchTemplateId(launchTemplateId: string  | undefined) {
        this['launch_template_id'] = launchTemplateId;
    }
    public get launchTemplateId(): string | undefined {
        return this['launch_template_id'];
    }
    public withLaunchTemplateVersion(launchTemplateVersion: CreateLaunchTemplateVersionRequestBodyLaunchTemplateVersion): CreateLaunchTemplateVersionRequestBody {
        this['launch_template_version'] = launchTemplateVersion;
        return this;
    }
    public set launchTemplateVersion(launchTemplateVersion: CreateLaunchTemplateVersionRequestBodyLaunchTemplateVersion  | undefined) {
        this['launch_template_version'] = launchTemplateVersion;
    }
    public get launchTemplateVersion(): CreateLaunchTemplateVersionRequestBodyLaunchTemplateVersion | undefined {
        return this['launch_template_version'];
    }
    public withDryRun(dryRun: boolean): CreateLaunchTemplateVersionRequestBody {
        this['dry_run'] = dryRun;
        return this;
    }
    public set dryRun(dryRun: boolean  | undefined) {
        this['dry_run'] = dryRun;
    }
    public get dryRun(): boolean | undefined {
        return this['dry_run'];
    }
}