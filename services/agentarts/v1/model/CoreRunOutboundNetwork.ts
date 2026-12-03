import { CoreRunVpcConfig } from './CoreRunVpcConfig';


export class CoreRunOutboundNetwork {
    private 'network_mode'?: CoreRunOutboundNetworkNetworkModeEnum | string;
    private 'vpc_config'?: CoreRunVpcConfig;
    public constructor(networkMode?: string) { 
        this['network_mode'] = networkMode;
    }
    public withNetworkMode(networkMode: CoreRunOutboundNetworkNetworkModeEnum | string): CoreRunOutboundNetwork {
        this['network_mode'] = networkMode;
        return this;
    }
    public set networkMode(networkMode: CoreRunOutboundNetworkNetworkModeEnum | string  | undefined) {
        this['network_mode'] = networkMode;
    }
    public get networkMode(): CoreRunOutboundNetworkNetworkModeEnum | string | undefined {
        return this['network_mode'];
    }
    public withVpcConfig(vpcConfig: CoreRunVpcConfig): CoreRunOutboundNetwork {
        this['vpc_config'] = vpcConfig;
        return this;
    }
    public set vpcConfig(vpcConfig: CoreRunVpcConfig  | undefined) {
        this['vpc_config'] = vpcConfig;
    }
    public get vpcConfig(): CoreRunVpcConfig | undefined {
        return this['vpc_config'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreRunOutboundNetworkNetworkModeEnum {
    PUBLIC = 'PUBLIC',
    VPC = 'VPC'
}
