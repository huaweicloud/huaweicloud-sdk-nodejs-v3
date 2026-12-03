import { BatchDeleteRuntimeTagsRequestBody } from './BatchDeleteRuntimeTagsRequestBody';


export class BatchDeleteCoreRuntimeTagsRequest {
    private 'runtime_id'?: string;
    public body?: BatchDeleteRuntimeTagsRequestBody;
    public constructor(runtimeId?: string) { 
        this['runtime_id'] = runtimeId;
    }
    public withRuntimeId(runtimeId: string): BatchDeleteCoreRuntimeTagsRequest {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
    public withBody(body: BatchDeleteRuntimeTagsRequestBody): BatchDeleteCoreRuntimeTagsRequest {
        this['body'] = body;
        return this;
    }
}