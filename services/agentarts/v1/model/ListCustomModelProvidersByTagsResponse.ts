import { CoreGatewaysResourceInstanceForTMS } from './CoreGatewaysResourceInstanceForTMS';
import { ListCoreGatewaysByTagsResponseBody } from './ListCoreGatewaysByTagsResponseBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCustomModelProvidersByTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public resources?: Array<CoreGatewaysResourceInstanceForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListCustomModelProvidersByTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<CoreGatewaysResourceInstanceForTMS>): ListCustomModelProvidersByTagsResponse {
        this['resources'] = resources;
        return this;
    }
}