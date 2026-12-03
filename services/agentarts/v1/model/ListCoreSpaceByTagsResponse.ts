import { CoreSpaceResourceInstanceForTMS } from './CoreSpaceResourceInstanceForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreSpaceByTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public resources?: Array<CoreSpaceResourceInstanceForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListCoreSpaceByTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<CoreSpaceResourceInstanceForTMS>): ListCoreSpaceByTagsResponse {
        this['resources'] = resources;
        return this;
    }
}