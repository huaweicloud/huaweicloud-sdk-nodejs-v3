import { APIVersionResp } from './APIVersionResp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowSpecificVersionResponse extends SdkResponse {
    public version?: APIVersionResp;
    public constructor() { 
        super();
    }
    public withVersion(version: APIVersionResp): ShowSpecificVersionResponse {
        this['version'] = version;
        return this;
    }
}