

export class OpsDataset {
    public id?: string;
    public version?: string;
    public constructor(id?: string, version?: string) { 
        this['id'] = id;
        this['version'] = version;
    }
    public withId(id: string): OpsDataset {
        this['id'] = id;
        return this;
    }
    public withVersion(version: string): OpsDataset {
        this['version'] = version;
        return this;
    }
}