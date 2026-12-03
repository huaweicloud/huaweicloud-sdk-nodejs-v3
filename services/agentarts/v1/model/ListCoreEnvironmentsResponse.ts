import { CoreEnvironmentSummary } from './CoreEnvironmentSummary';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreEnvironmentsResponse extends SdkResponse {
    public items?: Array<CoreEnvironmentSummary>;
    public total?: number;
    public constructor() { 
        super();
    }
    public withItems(items: Array<CoreEnvironmentSummary>): ListCoreEnvironmentsResponse {
        this['items'] = items;
        return this;
    }
    public withTotal(total: number): ListCoreEnvironmentsResponse {
        this['total'] = total;
        return this;
    }
}