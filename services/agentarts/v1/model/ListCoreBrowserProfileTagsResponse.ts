import { CoreToolsTagItemForResponse } from './CoreToolsTagItemForResponse';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreBrowserProfileTagsResponse extends SdkResponse {
    public tags?: Array<CoreToolsTagItemForResponse>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<CoreToolsTagItemForResponse>): ListCoreBrowserProfileTagsResponse {
        this['tags'] = tags;
        return this;
    }
}