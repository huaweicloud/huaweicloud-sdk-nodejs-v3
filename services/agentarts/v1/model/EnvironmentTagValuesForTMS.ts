

export class EnvironmentTagValuesForTMS {
    public key?: string;
    public values?: Array<string>;
    public constructor(key?: string) { 
        this['key'] = key;
    }
    public withKey(key: string): EnvironmentTagValuesForTMS {
        this['key'] = key;
        return this;
    }
    public withValues(values: Array<string>): EnvironmentTagValuesForTMS {
        this['values'] = values;
        return this;
    }
}