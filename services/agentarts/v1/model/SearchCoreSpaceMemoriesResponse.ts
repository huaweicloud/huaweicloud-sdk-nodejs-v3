import { MemorySearchResp } from './MemorySearchResp';
import { MemorySearchRespResults } from './MemorySearchRespResults';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class SearchCoreSpaceMemoriesResponse extends SdkResponse {
    public results?: Array<MemorySearchRespResults>;
    public query?: string;
    public total?: number;
    public constructor(results?: Array<MemorySearchRespResults>, total?: number) { 
        super();
        this['results'] = results;
        this['total'] = total;
    }
    public withResults(results: Array<MemorySearchRespResults>): SearchCoreSpaceMemoriesResponse {
        this['results'] = results;
        return this;
    }
    public withQuery(query: string): SearchCoreSpaceMemoriesResponse {
        this['query'] = query;
        return this;
    }
    public withTotal(total: number): SearchCoreSpaceMemoriesResponse {
        this['total'] = total;
        return this;
    }
}