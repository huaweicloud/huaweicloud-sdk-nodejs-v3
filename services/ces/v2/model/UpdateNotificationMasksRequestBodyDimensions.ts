

export class UpdateNotificationMasksRequestBodyDimensions {
    public name?: string;
    public value?: string;
    public constructor(name?: string, value?: string) { 
        this['name'] = name;
        this['value'] = value;
    }
    public withName(name: string): UpdateNotificationMasksRequestBodyDimensions {
        this['name'] = name;
        return this;
    }
    public withValue(value: string): UpdateNotificationMasksRequestBodyDimensions {
        this['value'] = value;
        return this;
    }
}