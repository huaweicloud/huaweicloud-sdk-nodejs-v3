import { BatchDeleteCustomModelProviderTagsRequestBody } from './BatchDeleteCustomModelProviderTagsRequestBody';


export class BatchDeleteCustomModelProviderTagsRequest {
    private 'custom_model_provider_id'?: string;
    public body?: BatchDeleteCustomModelProviderTagsRequestBody;
    public constructor(customModelProviderId?: string) { 
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public withCustomModelProviderId(customModelProviderId: string): BatchDeleteCustomModelProviderTagsRequest {
        this['custom_model_provider_id'] = customModelProviderId;
        return this;
    }
    public set customModelProviderId(customModelProviderId: string  | undefined) {
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public get customModelProviderId(): string | undefined {
        return this['custom_model_provider_id'];
    }
    public withBody(body: BatchDeleteCustomModelProviderTagsRequestBody): BatchDeleteCustomModelProviderTagsRequest {
        this['body'] = body;
        return this;
    }
}