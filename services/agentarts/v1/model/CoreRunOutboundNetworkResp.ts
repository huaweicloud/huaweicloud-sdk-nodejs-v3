import { CoreRunVpcConfigResp } from './CoreRunVpcConfigResp';


export class CoreRunOutboundNetworkResp {
    private 'network_mode'?: CoreRunOutboundNetworkRespNetworkModeEnum | string;
    private 'vpc_config'?: CoreRunVpcConfigResp;
    public constructor(networkMode?: string) { 
        this['network_mode'] = networkMode;
    }
    public withNetworkMode(networkMode: CoreRunOutboundNetworkRespNetworkModeEnum | string): CoreRunOutboundNetworkResp {
        this['network_mode'] = networkMode;
        return this;
    }
    public set networkMode(networkMode: CoreRunOutboundNetworkRespNetworkModeEnum | string  | undefined) {
        this['network_mode'] = networkMode;
    }
    public get networkMode(): CoreRunOutboundNetworkRespNetworkModeEnum | string | undefined {
        return this['network_mode'];
    }
    public withVpcConfig(vpcConfig: CoreRunVpcConfigResp): CoreRunOutboundNetworkResp {
        this['vpc_config'] = vpcConfig;
        return this;
    }
    public set vpcConfig(vpcConfig: CoreRunVpcConfigResp  | undefined) {
        this['vpc_config'] = vpcConfig;
    }
    public get vpcConfig(): CoreRunVpcConfigResp | undefined {
        return this['vpc_config'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreRunOutboundNetworkRespNetworkModeEnum {
    PUBLIC = 'PUBLIC',
    VPC = 'VPC'
}
