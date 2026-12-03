import { CoreRunRuntimeVersion } from './CoreRunRuntimeVersion';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreRuntimeVersionsResponse extends SdkResponse {
    public total?: number;
    public items?: Array<CoreRunRuntimeVersion>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListCoreRuntimeVersionsResponse {
        this['total'] = total;
        return this;
    }
    public withItems(items: Array<CoreRunRuntimeVersion>): ListCoreRuntimeVersionsResponse {
        this['items'] = items;
        return this;
    }
}