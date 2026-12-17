import { PoolJob } from './PoolJob';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowJobResponse extends SdkResponse {
    public count?: number;
    public items?: Array<PoolJob>;
    public constructor() { 
        super();
    }
    public withCount(count: number): ShowJobResponse {
        this['count'] = count;
        return this;
    }
    public withItems(items: Array<PoolJob>): ShowJobResponse {
        this['items'] = items;
        return this;
    }
}