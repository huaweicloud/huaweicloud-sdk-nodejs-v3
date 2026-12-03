import { BatchCreateCoreRuntimeTagsRequestBody } from './BatchCreateCoreRuntimeTagsRequestBody';


export class BatchCreateCoreRuntimeTagsRequest {
    private 'runtime_id'?: string;
    public body?: BatchCreateCoreRuntimeTagsRequestBody;
    public constructor(runtimeId?: string) { 
        this['runtime_id'] = runtimeId;
    }
    public withRuntimeId(runtimeId: string): BatchCreateCoreRuntimeTagsRequest {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
    public withBody(body: BatchCreateCoreRuntimeTagsRequestBody): BatchCreateCoreRuntimeTagsRequest {
        this['body'] = body;
        return this;
    }
}