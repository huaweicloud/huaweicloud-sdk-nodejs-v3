import { Event } from './Event';


export class CreateScheduledEventRequest {
    private 'instance_id'?: string;
    public body?: Event;
    public constructor(instanceId?: string) { 
        this['instance_id'] = instanceId;
    }
    public withInstanceId(instanceId: string): CreateScheduledEventRequest {
        this['instance_id'] = instanceId;
        return this;
    }
    public set instanceId(instanceId: string  | undefined) {
        this['instance_id'] = instanceId;
    }
    public get instanceId(): string | undefined {
        return this['instance_id'];
    }
    public withBody(body: Event): CreateScheduledEventRequest {
        this['body'] = body;
        return this;
    }
}