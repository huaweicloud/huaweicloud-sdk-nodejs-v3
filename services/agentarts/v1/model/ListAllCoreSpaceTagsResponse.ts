import { CoreSpaceTagValuesForTMS } from './CoreSpaceTagValuesForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListAllCoreSpaceTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public tags?: Array<CoreSpaceTagValuesForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListAllCoreSpaceTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withTags(tags: Array<CoreSpaceTagValuesForTMS>): ListAllCoreSpaceTagsResponse {
        this['tags'] = tags;
        return this;
    }
}