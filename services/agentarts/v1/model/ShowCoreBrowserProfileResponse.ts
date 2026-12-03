import { BrowserProfileBasic } from './BrowserProfileBasic';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCoreBrowserProfileResponse extends SdkResponse {
    public body?: BrowserProfileBasic;
    public constructor() { 
        super();
    }
    public withBody(body: BrowserProfileBasic): ShowCoreBrowserProfileResponse {
        this['body'] = body;
        return this;
    }
}