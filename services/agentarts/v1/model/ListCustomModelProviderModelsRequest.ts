

export class ListCustomModelProviderModelsRequest {
    private 'custom_model_provider_id'?: string;
    public id?: string;
    private 'model_service_name'?: string;
    public limit?: number;
    public offset?: number;
    public constructor(customModelProviderId?: string) { 
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public withCustomModelProviderId(customModelProviderId: string): ListCustomModelProviderModelsRequest {
        this['custom_model_provider_id'] = customModelProviderId;
        return this;
    }
    public set customModelProviderId(customModelProviderId: string  | undefined) {
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public get customModelProviderId(): string | undefined {
        return this['custom_model_provider_id'];
    }
    public withId(id: string): ListCustomModelProviderModelsRequest {
        this['id'] = id;
        return this;
    }
    public withModelServiceName(modelServiceName: string): ListCustomModelProviderModelsRequest {
        this['model_service_name'] = modelServiceName;
        return this;
    }
    public set modelServiceName(modelServiceName: string  | undefined) {
        this['model_service_name'] = modelServiceName;
    }
    public get modelServiceName(): string | undefined {
        return this['model_service_name'];
    }
    public withLimit(limit: number): ListCustomModelProviderModelsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCustomModelProviderModelsRequest {
        this['offset'] = offset;
        return this;
    }
}