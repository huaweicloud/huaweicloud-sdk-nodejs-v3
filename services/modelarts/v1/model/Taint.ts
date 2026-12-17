

export class Taint {
    public key?: string;
    public value?: string;
    public effect?: string;
    public timeAdded?: Date;
    public constructor(key?: string, effect?: string) { 
        this['key'] = key;
        this['effect'] = effect;
    }
    public withKey(key: string): Taint {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): Taint {
        this['value'] = value;
        return this;
    }
    public withEffect(effect: string): Taint {
        this['effect'] = effect;
        return this;
    }
    public withTimeAdded(timeAdded: Date): Taint {
        this['timeAdded'] = timeAdded;
        return this;
    }
}