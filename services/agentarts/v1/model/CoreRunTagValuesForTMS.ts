

export class CoreRunTagValuesForTMS {
    public key?: string;
    public values?: Array<string>;
    public constructor(key?: string, values?: Array<string>) { 
        this['key'] = key;
        this['values'] = values;
    }
    public withKey(key: string): CoreRunTagValuesForTMS {
        this['key'] = key;
        return this;
    }
    public withValues(values: Array<string>): CoreRunTagValuesForTMS {
        this['values'] = values;
        return this;
    }
}