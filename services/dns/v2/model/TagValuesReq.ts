

export class TagValuesReq {
    public key?: string;
    public values?: Array<string>;
    public constructor() { 
    }
    public withKey(key: string): TagValuesReq {
        this['key'] = key;
        return this;
    }
    public withValues(values: Array<string>): TagValuesReq {
        this['values'] = values;
        return this;
    }
}