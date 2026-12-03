

export class CoreSpaceTagValuesForTMS {
    public key?: string;
    public values?: Array<string>;
    public constructor(key?: string, values?: Array<string>) { 
        this['key'] = key;
        this['values'] = values;
    }
    public withKey(key: string): CoreSpaceTagValuesForTMS {
        this['key'] = key;
        return this;
    }
    public withValues(values: Array<string>): CoreSpaceTagValuesForTMS {
        this['values'] = values;
        return this;
    }
}