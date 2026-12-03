import { CoreRunTagForTMS } from './CoreRunTagForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreRuntimeTagsResponse extends SdkResponse {
    public tags?: Array<CoreRunTagForTMS>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<CoreRunTagForTMS>): ListCoreRuntimeTagsResponse {
        this['tags'] = tags;
        return this;
    }
}