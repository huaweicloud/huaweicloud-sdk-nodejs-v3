import { UpdateCoreRuntimeRequestBody } from './UpdateCoreRuntimeRequestBody';


export class UpdateCoreRuntimeRequest {
    private 'runtime_id'?: string;
    public body?: UpdateCoreRuntimeRequestBody;
    public constructor(runtimeId?: string) { 
        this['runtime_id'] = runtimeId;
    }
    public withRuntimeId(runtimeId: string): UpdateCoreRuntimeRequest {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
    public withBody(body: UpdateCoreRuntimeRequestBody): UpdateCoreRuntimeRequest {
        this['body'] = body;
        return this;
    }
}