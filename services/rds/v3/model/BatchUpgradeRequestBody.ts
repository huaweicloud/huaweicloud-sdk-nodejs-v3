

export class BatchUpgradeRequestBody {
    private 'instance_ids'?: Array<string>;
    private 'target_version'?: string;
    public delay?: boolean;
    public constructor(instanceIds?: Array<string>) { 
        this['instance_ids'] = instanceIds;
    }
    public withInstanceIds(instanceIds: Array<string>): BatchUpgradeRequestBody {
        this['instance_ids'] = instanceIds;
        return this;
    }
    public set instanceIds(instanceIds: Array<string>  | undefined) {
        this['instance_ids'] = instanceIds;
    }
    public get instanceIds(): Array<string> | undefined {
        return this['instance_ids'];
    }
    public withTargetVersion(targetVersion: string): BatchUpgradeRequestBody {
        this['target_version'] = targetVersion;
        return this;
    }
    public set targetVersion(targetVersion: string  | undefined) {
        this['target_version'] = targetVersion;
    }
    public get targetVersion(): string | undefined {
        return this['target_version'];
    }
    public withDelay(delay: boolean): BatchUpgradeRequestBody {
        this['delay'] = delay;
        return this;
    }
}