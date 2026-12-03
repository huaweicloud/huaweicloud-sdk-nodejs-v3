import { CoreSpaceTagForTMS } from './CoreSpaceTagForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreSpaceTagsResponse extends SdkResponse {
    public tags?: Array<CoreSpaceTagForTMS>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<CoreSpaceTagForTMS>): ListCoreSpaceTagsResponse {
        this['tags'] = tags;
        return this;
    }
}