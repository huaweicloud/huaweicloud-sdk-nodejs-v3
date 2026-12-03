import { OpsTuningProduct } from './OpsTuningProduct';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsModelTuningTaskProductsResponse extends SdkResponse {
    public total?: number;
    public products?: Array<OpsTuningProduct>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListOpsModelTuningTaskProductsResponse {
        this['total'] = total;
        return this;
    }
    public withProducts(products: Array<OpsTuningProduct>): ListOpsModelTuningTaskProductsResponse {
        this['products'] = products;
        return this;
    }
}