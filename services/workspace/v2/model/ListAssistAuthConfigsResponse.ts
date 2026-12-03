import { AssistAuthConfigStrategy } from './AssistAuthConfigStrategy';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListAssistAuthConfigsResponse extends SdkResponse {
    public configs?: Array<AssistAuthConfigStrategy>;
    public count?: number;
    public constructor() { 
        super();
    }
    public withConfigs(configs: Array<AssistAuthConfigStrategy>): ListAssistAuthConfigsResponse {
        this['configs'] = configs;
        return this;
    }
    public withCount(count: number): ListAssistAuthConfigsResponse {
        this['count'] = count;
        return this;
    }
}