import { BatchCreateCoreRuntimeEndpointTagsRequestBody } from './BatchCreateCoreRuntimeEndpointTagsRequestBody';


export class BatchCreateCoreRuntimeEndpointTagsRequest {
    private 'endpoint_id'?: string;
    public body?: BatchCreateCoreRuntimeEndpointTagsRequestBody;
    public constructor(endpointId?: string) { 
        this['endpoint_id'] = endpointId;
    }
    public withEndpointId(endpointId: string): BatchCreateCoreRuntimeEndpointTagsRequest {
        this['endpoint_id'] = endpointId;
        return this;
    }
    public set endpointId(endpointId: string  | undefined) {
        this['endpoint_id'] = endpointId;
    }
    public get endpointId(): string | undefined {
        return this['endpoint_id'];
    }
    public withBody(body: BatchCreateCoreRuntimeEndpointTagsRequestBody): BatchCreateCoreRuntimeEndpointTagsRequest {
        this['body'] = body;
        return this;
    }
}