

export class CoreRunVersionWeight {
    private 'version_name'?: string;
    public weight?: number;
    public constructor() { 
    }
    public withVersionName(versionName: string): CoreRunVersionWeight {
        this['version_name'] = versionName;
        return this;
    }
    public set versionName(versionName: string  | undefined) {
        this['version_name'] = versionName;
    }
    public get versionName(): string | undefined {
        return this['version_name'];
    }
    public withWeight(weight: number): CoreRunVersionWeight {
        this['weight'] = weight;
        return this;
    }
}