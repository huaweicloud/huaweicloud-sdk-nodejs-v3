import { CoreToolsResourceInstanceForTMS } from './CoreToolsResourceInstanceForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreBrowserProfilesByTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public resources?: Array<CoreToolsResourceInstanceForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListCoreBrowserProfilesByTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<CoreToolsResourceInstanceForTMS>): ListCoreBrowserProfilesByTagsResponse {
        this['resources'] = resources;
        return this;
    }
}