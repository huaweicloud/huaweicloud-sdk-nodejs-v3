import { CoreGatewaysResourceInstanceForTMS } from './CoreGatewaysResourceInstanceForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreGatewaysByTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public resources?: Array<CoreGatewaysResourceInstanceForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListCoreGatewaysByTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<CoreGatewaysResourceInstanceForTMS>): ListCoreGatewaysByTagsResponse {
        this['resources'] = resources;
        return this;
    }
}