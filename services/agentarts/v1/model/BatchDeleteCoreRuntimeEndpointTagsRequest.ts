import { BatchDeleteRuntimeEndpointTagsRequestBody } from './BatchDeleteRuntimeEndpointTagsRequestBody';


export class BatchDeleteCoreRuntimeEndpointTagsRequest {
    private 'endpoint_id'?: string;
    public body?: BatchDeleteRuntimeEndpointTagsRequestBody;
    public constructor(endpointId?: string) { 
        this['endpoint_id'] = endpointId;
    }
    public withEndpointId(endpointId: string): BatchDeleteCoreRuntimeEndpointTagsRequest {
        this['endpoint_id'] = endpointId;
        return this;
    }
    public set endpointId(endpointId: string  | undefined) {
        this['endpoint_id'] = endpointId;
    }
    public get endpointId(): string | undefined {
        return this['endpoint_id'];
    }
    public withBody(body: BatchDeleteRuntimeEndpointTagsRequestBody): BatchDeleteCoreRuntimeEndpointTagsRequest {
        this['body'] = body;
        return this;
    }
}