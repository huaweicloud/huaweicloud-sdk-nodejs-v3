import { ManagedAgentFilterTagsResponseBody } from './ManagedAgentFilterTagsResponseBody';
import { ManagedAgentResourceInstanceForTMS } from './ManagedAgentResourceInstanceForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreEnvironmentByTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public resources?: Array<ManagedAgentResourceInstanceForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListCoreEnvironmentByTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<ManagedAgentResourceInstanceForTMS>): ListCoreEnvironmentByTagsResponse {
        this['resources'] = resources;
        return this;
    }
}