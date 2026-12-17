import { MemoryListResp } from './MemoryListResp';
import { MemoryRecord } from './MemoryRecord';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreSpaceMemoriesResponse extends SdkResponse {
    public items?: Array<MemoryRecord>;
    public total?: number;
    public limit?: number;
    public offset?: number;
    public constructor(items?: Array<MemoryRecord>, total?: number, limit?: number, offset?: number) { 
        super();
        this['items'] = items;
        this['total'] = total;
        this['limit'] = limit;
        this['offset'] = offset;
    }
    public withItems(items: Array<MemoryRecord>): ListCoreSpaceMemoriesResponse {
        this['items'] = items;
        return this;
    }
    public withTotal(total: number): ListCoreSpaceMemoriesResponse {
        this['total'] = total;
        return this;
    }
    public withLimit(limit: number): ListCoreSpaceMemoriesResponse {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreSpaceMemoriesResponse {
        this['offset'] = offset;
        return this;
    }
}