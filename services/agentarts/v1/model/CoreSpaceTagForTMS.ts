

export class CoreSpaceTagForTMS {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): CoreSpaceTagForTMS {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreSpaceTagForTMS {
        this['value'] = value;
        return this;
    }
}