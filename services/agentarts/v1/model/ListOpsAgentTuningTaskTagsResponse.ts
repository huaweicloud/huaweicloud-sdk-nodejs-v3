import { OpsResourceTags } from './OpsResourceTags';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsAgentTuningTaskTagsResponse extends SdkResponse {
    public tags?: Array<OpsTasksTagForTMS>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): ListOpsAgentTuningTaskTagsResponse {
        this['tags'] = tags;
        return this;
    }
}