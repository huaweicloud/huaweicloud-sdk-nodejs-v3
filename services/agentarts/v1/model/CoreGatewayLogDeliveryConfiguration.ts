

export class CoreGatewayLogDeliveryConfiguration {
    public enabled?: boolean;
    private 'log_group_id'?: string;
    private 'log_stream_id'?: string;
    public constructor(enabled?: boolean) { 
        this['enabled'] = enabled;
    }
    public withEnabled(enabled: boolean): CoreGatewayLogDeliveryConfiguration {
        this['enabled'] = enabled;
        return this;
    }
    public withLogGroupId(logGroupId: string): CoreGatewayLogDeliveryConfiguration {
        this['log_group_id'] = logGroupId;
        return this;
    }
    public set logGroupId(logGroupId: string  | undefined) {
        this['log_group_id'] = logGroupId;
    }
    public get logGroupId(): string | undefined {
        return this['log_group_id'];
    }
    public withLogStreamId(logStreamId: string): CoreGatewayLogDeliveryConfiguration {
        this['log_stream_id'] = logStreamId;
        return this;
    }
    public set logStreamId(logStreamId: string  | undefined) {
        this['log_stream_id'] = logStreamId;
    }
    public get logStreamId(): string | undefined {
        return this['log_stream_id'];
    }
}