import { PoolTag } from './PoolTag';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdatePoolTagsResponse extends SdkResponse {
    public tags?: Array<PoolTag>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<PoolTag>): UpdatePoolTagsResponse {
        this['tags'] = tags;
        return this;
    }
}