import { CoreToolsTagValuesForResponse } from './CoreToolsTagValuesForResponse';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListAllCoreBrowserTagsResponse extends SdkResponse {
    private 'total_count'?: number;
    public tags?: Array<CoreToolsTagValuesForResponse>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListAllCoreBrowserTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withTags(tags: Array<CoreToolsTagValuesForResponse>): ListAllCoreBrowserTagsResponse {
        this['tags'] = tags;
        return this;
    }
}