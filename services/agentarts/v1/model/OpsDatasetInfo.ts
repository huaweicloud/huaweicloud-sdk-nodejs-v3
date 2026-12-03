

export class OpsDatasetInfo {
    public id?: string;
    public version?: string;
    private 'version_name'?: string;
    public constructor(id?: string, version?: string) { 
        this['id'] = id;
        this['version'] = version;
    }
    public withId(id: string): OpsDatasetInfo {
        this['id'] = id;
        return this;
    }
    public withVersion(version: string): OpsDatasetInfo {
        this['version'] = version;
        return this;
    }
    public withVersionName(versionName: string): OpsDatasetInfo {
        this['version_name'] = versionName;
        return this;
    }
    public set versionName(versionName: string  | undefined) {
        this['version_name'] = versionName;
    }
    public get versionName(): string | undefined {
        return this['version_name'];
    }
}