import { APIVersionResp } from './APIVersionResp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListAllVersionResponse extends SdkResponse {
    public versions?: Array<APIVersionResp>;
    public constructor() { 
        super();
    }
    public withVersions(versions: Array<APIVersionResp>): ListAllVersionResponse {
        this['versions'] = versions;
        return this;
    }
}