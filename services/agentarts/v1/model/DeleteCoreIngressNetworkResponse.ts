
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class DeleteCoreIngressNetworkResponse extends SdkResponse {
    public id?: string;
    public status?: DeleteCoreIngressNetworkResponseStatusEnum | string;
    public constructor() { 
        super();
    }
    public withId(id: string): DeleteCoreIngressNetworkResponse {
        this['id'] = id;
        return this;
    }
    public withStatus(status: DeleteCoreIngressNetworkResponseStatusEnum | string): DeleteCoreIngressNetworkResponse {
        this['status'] = status;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum DeleteCoreIngressNetworkResponseStatusEnum {
    DELETING = 'DELETING'
}
