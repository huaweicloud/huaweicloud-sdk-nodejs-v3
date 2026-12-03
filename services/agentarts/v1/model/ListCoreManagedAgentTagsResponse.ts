import { ManagedAgentListResourceTagsResponseBody } from './ManagedAgentListResourceTagsResponseBody';
import { ManagedAgentTagForTMS } from './ManagedAgentTagForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreManagedAgentTagsResponse extends SdkResponse {
    public tags?: Array<ManagedAgentTagForTMS>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<ManagedAgentTagForTMS>): ListCoreManagedAgentTagsResponse {
        this['tags'] = tags;
        return this;
    }
}