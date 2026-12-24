import { EventExecuteOptions } from './EventExecuteOptions';


export class Event {
    public type?: EventTypeEnum | string;
    public state?: EventStateEnum | string;
    private 'not_before'?: string;
    private 'not_after'?: string;
    private 'not_before_deadline'?: string;
    public description?: string;
    private 'execute_options'?: EventExecuteOptions;
    public constructor(type?: string, state?: string, description?: string) { 
        this['type'] = type;
        this['state'] = state;
        this['description'] = description;
    }
    public withType(type: EventTypeEnum | string): Event {
        this['type'] = type;
        return this;
    }
    public withState(state: EventStateEnum | string): Event {
        this['state'] = state;
        return this;
    }
    public withNotBefore(notBefore: string): Event {
        this['not_before'] = notBefore;
        return this;
    }
    public set notBefore(notBefore: string  | undefined) {
        this['not_before'] = notBefore;
    }
    public get notBefore(): string | undefined {
        return this['not_before'];
    }
    public withNotAfter(notAfter: string): Event {
        this['not_after'] = notAfter;
        return this;
    }
    public set notAfter(notAfter: string  | undefined) {
        this['not_after'] = notAfter;
    }
    public get notAfter(): string | undefined {
        return this['not_after'];
    }
    public withNotBeforeDeadline(notBeforeDeadline: string): Event {
        this['not_before_deadline'] = notBeforeDeadline;
        return this;
    }
    public set notBeforeDeadline(notBeforeDeadline: string  | undefined) {
        this['not_before_deadline'] = notBeforeDeadline;
    }
    public get notBeforeDeadline(): string | undefined {
        return this['not_before_deadline'];
    }
    public withDescription(description: string): Event {
        this['description'] = description;
        return this;
    }
    public withExecuteOptions(executeOptions: EventExecuteOptions): Event {
        this['execute_options'] = executeOptions;
        return this;
    }
    public set executeOptions(executeOptions: EventExecuteOptions  | undefined) {
        this['execute_options'] = executeOptions;
    }
    public get executeOptions(): EventExecuteOptions | undefined {
        return this['execute_options'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum EventTypeEnum {
    INSTANCE_REBOOT = 'instance-reboot',
    INSTANCE_STOP = 'instance-stop',
    INSTANCE_MIGRATE = 'instance-migrate',
    INSTANCE_REDEPLOY = 'instance-redeploy',
    INSTANCE_RESIZE = 'instance-resize',
    LOCALDISK_RECOVERY = 'localdisk-recovery',
    SYSTEM_MAINTENANCE = 'system-maintenance',
    INSTANCE_LIVEMIGRATE = 'instance-livemigrate',
    INSTANCE_EVACUATE = 'instance-evacuate',
    SYSTEM_REBOOT = 'system-reboot'
}
/**
    * @export
    * @enum {string}
    */
export enum EventStateEnum {
    INQUIRING = 'inquiring',
    SCHEDULED = 'scheduled',
    EXECUTING = 'executing',
    COMPLETED = 'completed',
    FAILED = 'failed',
    CANCELED = 'canceled'
}
