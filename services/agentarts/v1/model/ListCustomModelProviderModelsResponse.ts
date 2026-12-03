import { CreateCustomModelProviderModelResponseBody } from './CreateCustomModelProviderModelResponseBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCustomModelProviderModelsResponse extends SdkResponse {
    public models?: Array<CreateCustomModelProviderModelResponseBody>;
    public size?: number;
    public total?: number;
    public constructor() { 
        super();
    }
    public withModels(models: Array<CreateCustomModelProviderModelResponseBody>): ListCustomModelProviderModelsResponse {
        this['models'] = models;
        return this;
    }
    public withSize(size: number): ListCustomModelProviderModelsResponse {
        this['size'] = size;
        return this;
    }
    public withTotal(total: number): ListCustomModelProviderModelsResponse {
        this['total'] = total;
        return this;
    }
}