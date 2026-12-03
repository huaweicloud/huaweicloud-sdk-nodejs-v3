

export class ListModelManagementQuotasRequest {
    private 'custom_model_provider_id'?: string;
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withCustomModelProviderId(customModelProviderId: string): ListModelManagementQuotasRequest {
        this['custom_model_provider_id'] = customModelProviderId;
        return this;
    }
    public set customModelProviderId(customModelProviderId: string  | undefined) {
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public get customModelProviderId(): string | undefined {
        return this['custom_model_provider_id'];
    }
    public withLimit(limit: number): ListModelManagementQuotasRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListModelManagementQuotasRequest {
        this['offset'] = offset;
        return this;
    }
}