import { CoreGatewayTag } from './CoreGatewayTag';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreGatewayTagsResponse extends SdkResponse {
    public tags?: Array<CoreGatewayTag>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<CoreGatewayTag>): ListCoreGatewayTagsResponse {
        this['tags'] = tags;
        return this;
    }
}