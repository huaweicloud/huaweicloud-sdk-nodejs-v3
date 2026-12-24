
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CloseAutoSqlLimitingResponse extends SdkResponse {
    public resp?: string;
    public constructor() { 
        super();
    }
    public withResp(resp: string): CloseAutoSqlLimitingResponse {
        this['resp'] = resp;
        return this;
    }
}