

export class StopGcTaskRequest {
    private 'instance_id'?: string;
    private 'gc_id'?: string;
    public constructor(instanceId?: string, gcId?: string) { 
        this['instance_id'] = instanceId;
        this['gc_id'] = gcId;
    }
    public withInstanceId(instanceId: string): StopGcTaskRequest {
        this['instance_id'] = instanceId;
        return this;
    }
    public set instanceId(instanceId: string  | undefined) {
        this['instance_id'] = instanceId;
    }
    public get instanceId(): string | undefined {
        return this['instance_id'];
    }
    public withGcId(gcId: string): StopGcTaskRequest {
        this['gc_id'] = gcId;
        return this;
    }
    public set gcId(gcId: string  | undefined) {
        this['gc_id'] = gcId;
    }
    public get gcId(): string | undefined {
        return this['gc_id'];
    }
}