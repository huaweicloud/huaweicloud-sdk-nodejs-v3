import { MemorySearchRespResults } from './MemorySearchRespResults';


export class MemorySearchResp {
    public results?: Array<MemorySearchRespResults>;
    public query?: string;
    public total?: number;
    public constructor(results?: Array<MemorySearchRespResults>, total?: number) { 
        this['results'] = results;
        this['total'] = total;
    }
    public withResults(results: Array<MemorySearchRespResults>): MemorySearchResp {
        this['results'] = results;
        return this;
    }
    public withQuery(query: string): MemorySearchResp {
        this['query'] = query;
        return this;
    }
    public withTotal(total: number): MemorySearchResp {
        this['total'] = total;
        return this;
    }
}