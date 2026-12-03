import { CorePaginatedResponse } from './CorePaginatedResponse';
import { ToolSessionBasic } from './ToolSessionBasic';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreBrowserSessionsResponse extends SdkResponse {
    private 'total_count'?: number;
    public items?: Array<ToolSessionBasic>;
    public constructor(totalCount?: number, items?: Array<ToolSessionBasic>) { 
        super();
        this['total_count'] = totalCount;
        this['items'] = items;
    }
    public withTotalCount(totalCount: number): ListCoreBrowserSessionsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withItems(items: Array<ToolSessionBasic>): ListCoreBrowserSessionsResponse {
        this['items'] = items;
        return this;
    }
}