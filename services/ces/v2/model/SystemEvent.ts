import { SystemEventI18n } from './SystemEventI18n';


export class SystemEvent {
    public namespace?: string;
    private 'event_name'?: string;
    private 'event_type'?: SystemEventEventTypeEnum | string;
    public i18n?: SystemEventI18n;
    public constructor() { 
    }
    public withNamespace(namespace: string): SystemEvent {
        this['namespace'] = namespace;
        return this;
    }
    public withEventName(eventName: string): SystemEvent {
        this['event_name'] = eventName;
        return this;
    }
    public set eventName(eventName: string  | undefined) {
        this['event_name'] = eventName;
    }
    public get eventName(): string | undefined {
        return this['event_name'];
    }
    public withEventType(eventType: SystemEventEventTypeEnum | string): SystemEvent {
        this['event_type'] = eventType;
        return this;
    }
    public set eventType(eventType: SystemEventEventTypeEnum | string  | undefined) {
        this['event_type'] = eventType;
    }
    public get eventType(): SystemEventEventTypeEnum | string | undefined {
        return this['event_type'];
    }
    public withI18n(i18n: SystemEventI18n): SystemEvent {
        this['i18n'] = i18n;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum SystemEventEventTypeEnum {
    EVENT_SYS = 'EVENT.SYS'
}
