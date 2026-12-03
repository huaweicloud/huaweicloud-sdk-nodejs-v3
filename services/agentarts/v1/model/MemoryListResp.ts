import { MemoryRecord } from './MemoryRecord';


export class MemoryListResp {
    public items?: Array<MemoryRecord>;
    public total?: number;
    public limit?: number;
    public offset?: number;
    public constructor(items?: Array<MemoryRecord>, total?: number, limit?: number, offset?: number) { 
        this['items'] = items;
        this['total'] = total;
        this['limit'] = limit;
        this['offset'] = offset;
    }
    public withItems(items: Array<MemoryRecord>): MemoryListResp {
        this['items'] = items;
        return this;
    }
    public withTotal(total: number): MemoryListResp {
        this['total'] = total;
        return this;
    }
    public withLimit(limit: number): MemoryListResp {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): MemoryListResp {
        this['offset'] = offset;
        return this;
    }
}