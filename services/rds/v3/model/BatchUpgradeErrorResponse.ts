

export class BatchUpgradeErrorResponse {
    private 'instance_id'?: string;
    private 'failure_reason'?: string;
    public constructor() { 
    }
    public withInstanceId(instanceId: string): BatchUpgradeErrorResponse {
        this['instance_id'] = instanceId;
        return this;
    }
    public set instanceId(instanceId: string  | undefined) {
        this['instance_id'] = instanceId;
    }
    public get instanceId(): string | undefined {
        return this['instance_id'];
    }
    public withFailureReason(failureReason: string): BatchUpgradeErrorResponse {
        this['failure_reason'] = failureReason;
        return this;
    }
    public set failureReason(failureReason: string  | undefined) {
        this['failure_reason'] = failureReason;
    }
    public get failureReason(): string | undefined {
        return this['failure_reason'];
    }
}