

export class DeleteAlarmResourceDimension {
    public name?: string;
    public value?: string;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): DeleteAlarmResourceDimension {
        this['name'] = name;
        return this;
    }
    public withValue(value: string): DeleteAlarmResourceDimension {
        this['value'] = value;
        return this;
    }
}