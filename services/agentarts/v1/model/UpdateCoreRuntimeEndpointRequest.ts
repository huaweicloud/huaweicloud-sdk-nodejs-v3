import { UpdateCoreRuntimeEndpointRequestBody } from './UpdateCoreRuntimeEndpointRequestBody';


export class UpdateCoreRuntimeEndpointRequest {
    private 'runtime_id'?: string;
    private 'endpoint_id'?: string;
    public body?: UpdateCoreRuntimeEndpointRequestBody;
    public constructor(runtimeId?: string, endpointId?: string) { 
        this['runtime_id'] = runtimeId;
        this['endpoint_id'] = endpointId;
    }
    public withRuntimeId(runtimeId: string): UpdateCoreRuntimeEndpointRequest {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
    public withEndpointId(endpointId: string): UpdateCoreRuntimeEndpointRequest {
        this['endpoint_id'] = endpointId;
        return this;
    }
    public set endpointId(endpointId: string  | undefined) {
        this['endpoint_id'] = endpointId;
    }
    public get endpointId(): string | undefined {
        return this['endpoint_id'];
    }
    public withBody(body: UpdateCoreRuntimeEndpointRequestBody): UpdateCoreRuntimeEndpointRequest {
        this['body'] = body;
        return this;
    }
}