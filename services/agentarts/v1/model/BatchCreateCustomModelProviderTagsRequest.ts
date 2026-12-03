import { BatchCreateCustomModelProviderTagsRequestBody } from './BatchCreateCustomModelProviderTagsRequestBody';


export class BatchCreateCustomModelProviderTagsRequest {
    private 'custom_model_provider_id'?: string;
    public body?: BatchCreateCustomModelProviderTagsRequestBody;
    public constructor(customModelProviderId?: string) { 
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public withCustomModelProviderId(customModelProviderId: string): BatchCreateCustomModelProviderTagsRequest {
        this['custom_model_provider_id'] = customModelProviderId;
        return this;
    }
    public set customModelProviderId(customModelProviderId: string  | undefined) {
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public get customModelProviderId(): string | undefined {
        return this['custom_model_provider_id'];
    }
    public withBody(body: BatchCreateCustomModelProviderTagsRequestBody): BatchCreateCustomModelProviderTagsRequest {
        this['body'] = body;
        return this;
    }
}