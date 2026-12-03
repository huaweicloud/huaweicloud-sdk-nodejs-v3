import { ListCoreGatewaySupportedServicesItem } from './ListCoreGatewaySupportedServicesItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreGatewaySupportedServicesResponse extends SdkResponse {
    private 'supported_services'?: Array<ListCoreGatewaySupportedServicesItem>;
    public constructor() { 
        super();
    }
    public withSupportedServices(supportedServices: Array<ListCoreGatewaySupportedServicesItem>): ListCoreGatewaySupportedServicesResponse {
        this['supported_services'] = supportedServices;
        return this;
    }
    public set supportedServices(supportedServices: Array<ListCoreGatewaySupportedServicesItem>  | undefined) {
        this['supported_services'] = supportedServices;
    }
    public get supportedServices(): Array<ListCoreGatewaySupportedServicesItem> | undefined {
        return this['supported_services'];
    }
}