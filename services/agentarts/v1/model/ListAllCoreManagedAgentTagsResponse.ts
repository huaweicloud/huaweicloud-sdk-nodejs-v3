import { ManagedAgentListAllTagsResponseBody } from './ManagedAgentListAllTagsResponseBody';
import { ManagedAgentTagValuesForTMS } from './ManagedAgentTagValuesForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListAllCoreManagedAgentTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public tags?: Array<ManagedAgentTagValuesForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListAllCoreManagedAgentTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withTags(tags: Array<ManagedAgentTagValuesForTMS>): ListAllCoreManagedAgentTagsResponse {
        this['tags'] = tags;
        return this;
    }
}