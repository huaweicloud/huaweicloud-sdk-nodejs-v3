import { MemoryListResp } from './MemoryListResp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreSpaceMemoriesResponse extends SdkResponse {
    public body?: MemoryListResp;
    public constructor() { 
        super();
    }
    public withBody(body: MemoryListResp): ListCoreSpaceMemoriesResponse {
        this['body'] = body;
        return this;
    }
}