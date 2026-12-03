import { CreateAssistAuthMethodConfigResponseBodyData } from './CreateAssistAuthMethodConfigResponseBodyData';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateAssistAuthMethodConfigResponse extends SdkResponse {
    public data?: CreateAssistAuthMethodConfigResponseBodyData;
    public constructor() { 
        super();
    }
    public withData(data: CreateAssistAuthMethodConfigResponseBodyData): CreateAssistAuthMethodConfigResponse {
        this['data'] = data;
        return this;
    }
}