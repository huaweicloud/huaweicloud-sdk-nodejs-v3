import { MemorySearchResp } from './MemorySearchResp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class SearchCoreSpaceMemoriesResponse extends SdkResponse {
    public body?: MemorySearchResp;
    public constructor() { 
        super();
    }
    public withBody(body: MemorySearchResp): SearchCoreSpaceMemoriesResponse {
        this['body'] = body;
        return this;
    }
}