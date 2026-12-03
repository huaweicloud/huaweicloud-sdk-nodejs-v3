

export class DeleteCoreRuntimeEndpointRequest {
    private 'runtime_id'?: string;
    private 'endpoint_id'?: string;
    public constructor(runtimeId?: string, endpointId?: string) { 
        this['runtime_id'] = runtimeId;
        this['endpoint_id'] = endpointId;
    }
    public withRuntimeId(runtimeId: string): DeleteCoreRuntimeEndpointRequest {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
    public withEndpointId(endpointId: string): DeleteCoreRuntimeEndpointRequest {
        this['endpoint_id'] = endpointId;
        return this;
    }
    public set endpointId(endpointId: string  | undefined) {
        this['endpoint_id'] = endpointId;
    }
    public get endpointId(): string | undefined {
        return this['endpoint_id'];
    }
}