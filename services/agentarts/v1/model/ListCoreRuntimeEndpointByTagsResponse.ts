import { CoreRunResourceInstanceForTMS } from './CoreRunResourceInstanceForTMS';
import { ListCoreRuntimesByTagsResponseBody } from './ListCoreRuntimesByTagsResponseBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreRuntimeEndpointByTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public resources?: Array<CoreRunResourceInstanceForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListCoreRuntimeEndpointByTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<CoreRunResourceInstanceForTMS>): ListCoreRuntimeEndpointByTagsResponse {
        this['resources'] = resources;
        return this;
    }
}