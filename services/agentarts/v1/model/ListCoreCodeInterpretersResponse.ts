import { CorePaginatedResponse } from './CorePaginatedResponse';
import { CoreToolBasic } from './CoreToolBasic';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreCodeInterpretersResponse extends SdkResponse {
    private 'total_count'?: number;
    public items?: Array<CoreToolBasic>;
    public constructor(totalCount?: number, items?: Array<CoreToolBasic>) { 
        super();
        this['total_count'] = totalCount;
        this['items'] = items;
    }
    public withTotalCount(totalCount: number): ListCoreCodeInterpretersResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withItems(items: Array<CoreToolBasic>): ListCoreCodeInterpretersResponse {
        this['items'] = items;
        return this;
    }
}