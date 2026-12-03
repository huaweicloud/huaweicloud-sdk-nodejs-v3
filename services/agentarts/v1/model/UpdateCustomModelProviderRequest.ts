import { UpdateCustomModelProviderRequestBody } from './UpdateCustomModelProviderRequestBody';


export class UpdateCustomModelProviderRequest {
    private 'custom_model_provider_id'?: string;
    public body?: UpdateCustomModelProviderRequestBody;
    public constructor(customModelProviderId?: string) { 
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public withCustomModelProviderId(customModelProviderId: string): UpdateCustomModelProviderRequest {
        this['custom_model_provider_id'] = customModelProviderId;
        return this;
    }
    public set customModelProviderId(customModelProviderId: string  | undefined) {
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public get customModelProviderId(): string | undefined {
        return this['custom_model_provider_id'];
    }
    public withBody(body: UpdateCustomModelProviderRequestBody): UpdateCustomModelProviderRequest {
        this['body'] = body;
        return this;
    }
}