
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListAvailableManagementIpCidrResponse extends SdkResponse {
    private 'available_cidr_options'?: Array<string>;
    public constructor() { 
        super();
    }
    public withAvailableCidrOptions(availableCidrOptions: Array<string>): ListAvailableManagementIpCidrResponse {
        this['available_cidr_options'] = availableCidrOptions;
        return this;
    }
    public set availableCidrOptions(availableCidrOptions: Array<string>  | undefined) {
        this['available_cidr_options'] = availableCidrOptions;
    }
    public get availableCidrOptions(): Array<string> | undefined {
        return this['available_cidr_options'];
    }
}