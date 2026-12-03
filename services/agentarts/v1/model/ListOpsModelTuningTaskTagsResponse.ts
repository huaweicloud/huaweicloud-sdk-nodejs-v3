import { OpsResourceTags } from './OpsResourceTags';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsModelTuningTaskTagsResponse extends SdkResponse {
    public tags?: Array<OpsTasksTagForTMS>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): ListOpsModelTuningTaskTagsResponse {
        this['tags'] = tags;
        return this;
    }
}