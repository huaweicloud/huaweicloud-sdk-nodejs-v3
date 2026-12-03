import { CoreToolsTagItemForResponse } from './CoreToolsTagItemForResponse';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreBrowserTagsResponse extends SdkResponse {
    public tags?: Array<CoreToolsTagItemForResponse>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<CoreToolsTagItemForResponse>): ListCoreBrowserTagsResponse {
        this['tags'] = tags;
        return this;
    }
}