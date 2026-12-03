import { CoreGatewayTag } from './CoreGatewayTag';
import { ListCoreGatewayTagsResponseBody } from './ListCoreGatewayTagsResponseBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCustomModelProviderTagsResponse extends SdkResponse {
    public tags?: Array<CoreGatewayTag>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<CoreGatewayTag>): ListCustomModelProviderTagsResponse {
        this['tags'] = tags;
        return this;
    }
}