

export class OpsTmsTagFilter {
    public key?: string;
    public values?: Array<string>;
    public constructor() { 
    }
    public withKey(key: string): OpsTmsTagFilter {
        this['key'] = key;
        return this;
    }
    public withValues(values: Array<string>): OpsTmsTagFilter {
        this['values'] = values;
        return this;
    }
}