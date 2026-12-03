import { CreateCustomModelProviderResponseBody } from './CreateCustomModelProviderResponseBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCustomModelProvidersResponse extends SdkResponse {
    private 'model_providers'?: Array<CreateCustomModelProviderResponseBody>;
    public size?: number;
    public total?: number;
    public constructor() { 
        super();
    }
    public withModelProviders(modelProviders: Array<CreateCustomModelProviderResponseBody>): ListCustomModelProvidersResponse {
        this['model_providers'] = modelProviders;
        return this;
    }
    public set modelProviders(modelProviders: Array<CreateCustomModelProviderResponseBody>  | undefined) {
        this['model_providers'] = modelProviders;
    }
    public get modelProviders(): Array<CreateCustomModelProviderResponseBody> | undefined {
        return this['model_providers'];
    }
    public withSize(size: number): ListCustomModelProvidersResponse {
        this['size'] = size;
        return this;
    }
    public withTotal(total: number): ListCustomModelProvidersResponse {
        this['total'] = total;
        return this;
    }
}