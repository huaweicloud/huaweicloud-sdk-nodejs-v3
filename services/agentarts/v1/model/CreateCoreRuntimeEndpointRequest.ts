import { CreateCoreRuntimeEndpointRequestBody } from './CreateCoreRuntimeEndpointRequestBody';


export class CreateCoreRuntimeEndpointRequest {
    private 'runtime_id'?: string;
    public body?: CreateCoreRuntimeEndpointRequestBody;
    public constructor(runtimeId?: string) { 
        this['runtime_id'] = runtimeId;
    }
    public withRuntimeId(runtimeId: string): CreateCoreRuntimeEndpointRequest {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
    public withBody(body: CreateCoreRuntimeEndpointRequestBody): CreateCoreRuntimeEndpointRequest {
        this['body'] = body;
        return this;
    }
}