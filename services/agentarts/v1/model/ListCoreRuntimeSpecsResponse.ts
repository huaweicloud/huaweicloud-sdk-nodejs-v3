import { CoreRuntimeSpecsResp } from './CoreRuntimeSpecsResp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreRuntimeSpecsResponse extends SdkResponse {
    public specs?: Array<CoreRuntimeSpecsResp>;
    public total?: number;
    public constructor() { 
        super();
    }
    public withSpecs(specs: Array<CoreRuntimeSpecsResp>): ListCoreRuntimeSpecsResponse {
        this['specs'] = specs;
        return this;
    }
    public withTotal(total: number): ListCoreRuntimeSpecsResponse {
        this['total'] = total;
        return this;
    }
}