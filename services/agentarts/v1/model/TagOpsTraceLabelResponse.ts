
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class TagOpsTraceLabelResponse extends SdkResponse {
    public code?: string;
    public message?: string;
    public constructor() { 
        super();
    }
    public withCode(code: string): TagOpsTraceLabelResponse {
        this['code'] = code;
        return this;
    }
    public withMessage(message: string): TagOpsTraceLabelResponse {
        this['message'] = message;
        return this;
    }
}