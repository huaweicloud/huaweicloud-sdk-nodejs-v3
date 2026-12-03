import { UpdateCustomModelProviderModelRequestBody } from './UpdateCustomModelProviderModelRequestBody';


export class UpdateCustomModelProviderModelRequest {
    private 'model_id'?: string;
    private 'custom_model_provider_id'?: string;
    public body?: UpdateCustomModelProviderModelRequestBody;
    public constructor(modelId?: string, customModelProviderId?: string) { 
        this['model_id'] = modelId;
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public withModelId(modelId: string): UpdateCustomModelProviderModelRequest {
        this['model_id'] = modelId;
        return this;
    }
    public set modelId(modelId: string  | undefined) {
        this['model_id'] = modelId;
    }
    public get modelId(): string | undefined {
        return this['model_id'];
    }
    public withCustomModelProviderId(customModelProviderId: string): UpdateCustomModelProviderModelRequest {
        this['custom_model_provider_id'] = customModelProviderId;
        return this;
    }
    public set customModelProviderId(customModelProviderId: string  | undefined) {
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public get customModelProviderId(): string | undefined {
        return this['custom_model_provider_id'];
    }
    public withBody(body: UpdateCustomModelProviderModelRequestBody): UpdateCustomModelProviderModelRequest {
        this['body'] = body;
        return this;
    }
}