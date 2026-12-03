import { OpsAllResourcesTags } from './OpsAllResourcesTags';
import { OpsTasksTagValuesForTMS } from './OpsTasksTagValuesForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListAllOpsAgentTuningTaskTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public tags?: Array<OpsTasksTagValuesForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListAllOpsAgentTuningTaskTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withTags(tags: Array<OpsTasksTagValuesForTMS>): ListAllOpsAgentTuningTaskTagsResponse {
        this['tags'] = tags;
        return this;
    }
}