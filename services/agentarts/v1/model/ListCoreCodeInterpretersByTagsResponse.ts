import { CoreToolsResourceInstanceForTMS } from './CoreToolsResourceInstanceForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreCodeInterpretersByTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public resources?: Array<CoreToolsResourceInstanceForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListCoreCodeInterpretersByTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<CoreToolsResourceInstanceForTMS>): ListCoreCodeInterpretersByTagsResponse {
        this['resources'] = resources;
        return this;
    }
}