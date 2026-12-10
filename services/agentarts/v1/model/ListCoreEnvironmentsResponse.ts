import { EnvironmentSummary } from './EnvironmentSummary';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreEnvironmentsResponse extends SdkResponse {
    public items?: Array<EnvironmentSummary>;
    public total?: number;
    public constructor() { 
        super();
    }
    public withItems(items: Array<EnvironmentSummary>): ListCoreEnvironmentsResponse {
        this['items'] = items;
        return this;
    }
    public withTotal(total: number): ListCoreEnvironmentsResponse {
        this['total'] = total;
        return this;
    }
}