import { CoreGatewaysTagsForTMS } from './CoreGatewaysTagsForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListAllCoreGatewayTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public tags?: Array<CoreGatewaysTagsForTMS>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListAllCoreGatewayTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withTags(tags: Array<CoreGatewaysTagsForTMS>): ListAllCoreGatewayTagsResponse {
        this['tags'] = tags;
        return this;
    }
}