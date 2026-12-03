import { CreateCustomModelProviderModelRequestBody } from './CreateCustomModelProviderModelRequestBody';


export class CreateCustomModelProviderModelRequest {
    private 'custom_model_provider_id'?: string;
    public body?: CreateCustomModelProviderModelRequestBody;
    public constructor(customModelProviderId?: string) { 
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public withCustomModelProviderId(customModelProviderId: string): CreateCustomModelProviderModelRequest {
        this['custom_model_provider_id'] = customModelProviderId;
        return this;
    }
    public set customModelProviderId(customModelProviderId: string  | undefined) {
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public get customModelProviderId(): string | undefined {
        return this['custom_model_provider_id'];
    }
    public withBody(body: CreateCustomModelProviderModelRequestBody): CreateCustomModelProviderModelRequest {
        this['body'] = body;
        return this;
    }
}