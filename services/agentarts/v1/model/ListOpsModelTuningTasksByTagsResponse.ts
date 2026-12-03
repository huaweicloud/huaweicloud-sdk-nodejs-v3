import { OpsTaskResourcesForTMS } from './OpsTaskResourcesForTMS';
import { OpsTasksResourceInstanceForTMS } from './OpsTasksResourceInstanceForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsModelTuningTasksByTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public resources?: Array<OpsTasksResourceInstanceForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListOpsModelTuningTasksByTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<OpsTasksResourceInstanceForTMS>): ListOpsModelTuningTasksByTagsResponse {
        this['resources'] = resources;
        return this;
    }
}