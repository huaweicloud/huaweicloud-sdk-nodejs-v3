import { ManagedAgentListResourceTagsResponseBody } from './ManagedAgentListResourceTagsResponseBody';
import { ManagedAgentTagForTMS } from './ManagedAgentTagForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreEnvironmentTagsResponse extends SdkResponse {
    public tags?: Array<ManagedAgentTagForTMS>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<ManagedAgentTagForTMS>): ListCoreEnvironmentTagsResponse {
        this['tags'] = tags;
        return this;
    }
}