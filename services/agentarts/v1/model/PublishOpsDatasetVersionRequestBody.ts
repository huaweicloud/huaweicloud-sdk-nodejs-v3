

export class PublishOpsDatasetVersionRequestBody {
    private 'version_name'?: string;
    public description?: string;
    public constructor(versionName?: string) { 
        this['version_name'] = versionName;
    }
    public withVersionName(versionName: string): PublishOpsDatasetVersionRequestBody {
        this['version_name'] = versionName;
        return this;
    }
    public set versionName(versionName: string  | undefined) {
        this['version_name'] = versionName;
    }
    public get versionName(): string | undefined {
        return this['version_name'];
    }
    public withDescription(description: string): PublishOpsDatasetVersionRequestBody {
        this['description'] = description;
        return this;
    }
}