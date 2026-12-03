

export class CoreGatewaysTagValuesForTMS {
    public key?: string;
    public values?: Array<string>;
    public constructor(key?: string, values?: Array<string>) { 
        this['key'] = key;
        this['values'] = values;
    }
    public withKey(key: string): CoreGatewaysTagValuesForTMS {
        this['key'] = key;
        return this;
    }
    public withValues(values: Array<string>): CoreGatewaysTagValuesForTMS {
        this['values'] = values;
        return this;
    }
}