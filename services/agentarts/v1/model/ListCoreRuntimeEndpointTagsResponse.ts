import { CoreRunTagForTMS } from './CoreRunTagForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreRuntimeEndpointTagsResponse extends SdkResponse {
    public tags?: Array<CoreRunTagForTMS>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<CoreRunTagForTMS>): ListCoreRuntimeEndpointTagsResponse {
        this['tags'] = tags;
        return this;
    }
}