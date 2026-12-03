import { CoreRunResourceInstanceForTMS } from './CoreRunResourceInstanceForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreRuntimeByTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public resources?: Array<CoreRunResourceInstanceForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListCoreRuntimeByTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<CoreRunResourceInstanceForTMS>): ListCoreRuntimeByTagsResponse {
        this['resources'] = resources;
        return this;
    }
}