import { CoreRunTagValuesForTMS } from './CoreRunTagValuesForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListAllCoreRuntimeEndpointTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public tags?: Array<CoreRunTagValuesForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListAllCoreRuntimeEndpointTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withTags(tags: Array<CoreRunTagValuesForTMS>): ListAllCoreRuntimeEndpointTagsResponse {
        this['tags'] = tags;
        return this;
    }
}