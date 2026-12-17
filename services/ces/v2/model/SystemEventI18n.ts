

export class SystemEventI18n {
    private 'event_type'?: string;
    private 'event_name'?: string;
    public namespace?: string;
    public constructor() { 
    }
    public withEventType(eventType: string): SystemEventI18n {
        this['event_type'] = eventType;
        return this;
    }
    public set eventType(eventType: string  | undefined) {
        this['event_type'] = eventType;
    }
    public get eventType(): string | undefined {
        return this['event_type'];
    }
    public withEventName(eventName: string): SystemEventI18n {
        this['event_name'] = eventName;
        return this;
    }
    public set eventName(eventName: string  | undefined) {
        this['event_name'] = eventName;
    }
    public get eventName(): string | undefined {
        return this['event_name'];
    }
    public withNamespace(namespace: string): SystemEventI18n {
        this['namespace'] = namespace;
        return this;
    }
}