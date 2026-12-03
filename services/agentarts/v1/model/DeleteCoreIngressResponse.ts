
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class DeleteCoreIngressResponse extends SdkResponse {
    public id?: string;
    public status?: DeleteCoreIngressResponseStatusEnum | string;
    public constructor() { 
        super();
    }
    public withId(id: string): DeleteCoreIngressResponse {
        this['id'] = id;
        return this;
    }
    public withStatus(status: DeleteCoreIngressResponseStatusEnum | string): DeleteCoreIngressResponse {
        this['status'] = status;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum DeleteCoreIngressResponseStatusEnum {
    DELETE_PENDING = 'DELETE_PENDING',
    DELETE_FAILED = 'DELETE_FAILED'
}
