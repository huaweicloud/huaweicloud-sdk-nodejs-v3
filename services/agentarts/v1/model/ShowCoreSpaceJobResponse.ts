import { GetCoreSpaceJobResponseBody } from './GetCoreSpaceJobResponseBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCoreSpaceJobResponse extends SdkResponse {
    public body?: GetCoreSpaceJobResponseBody;
    public constructor() { 
        super();
    }
    public withBody(body: GetCoreSpaceJobResponseBody): ShowCoreSpaceJobResponse {
        this['body'] = body;
        return this;
    }
}