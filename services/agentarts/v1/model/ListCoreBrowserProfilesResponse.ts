import { BrowserProfileBasic } from './BrowserProfileBasic';
import { CorePaginatedResponse } from './CorePaginatedResponse';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreBrowserProfilesResponse extends SdkResponse {
    private 'total_count'?: number;
    public items?: Array<BrowserProfileBasic>;
    public constructor(totalCount?: number, items?: Array<BrowserProfileBasic>) { 
        super();
        this['total_count'] = totalCount;
        this['items'] = items;
    }
    public withTotalCount(totalCount: number): ListCoreBrowserProfilesResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withItems(items: Array<BrowserProfileBasic>): ListCoreBrowserProfilesResponse {
        this['items'] = items;
        return this;
    }
}