
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class OpenAutoSqlLimitingResponse extends SdkResponse {
    public resp?: string;
    public constructor() { 
        super();
    }
    public withResp(resp: string): OpenAutoSqlLimitingResponse {
        this['resp'] = resp;
        return this;
    }
}