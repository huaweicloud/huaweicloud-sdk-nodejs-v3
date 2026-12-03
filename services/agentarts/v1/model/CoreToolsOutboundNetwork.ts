import { CoreToolsVpcConfig } from './CoreToolsVpcConfig';


export class CoreToolsOutboundNetwork {
    private 'network_mode'?: CoreToolsOutboundNetworkNetworkModeEnum | string;
    private 'vpc_config'?: CoreToolsVpcConfig;
    public constructor(networkMode?: string) { 
        this['network_mode'] = networkMode;
    }
    public withNetworkMode(networkMode: CoreToolsOutboundNetworkNetworkModeEnum | string): CoreToolsOutboundNetwork {
        this['network_mode'] = networkMode;
        return this;
    }
    public set networkMode(networkMode: CoreToolsOutboundNetworkNetworkModeEnum | string  | undefined) {
        this['network_mode'] = networkMode;
    }
    public get networkMode(): CoreToolsOutboundNetworkNetworkModeEnum | string | undefined {
        return this['network_mode'];
    }
    public withVpcConfig(vpcConfig: CoreToolsVpcConfig): CoreToolsOutboundNetwork {
        this['vpc_config'] = vpcConfig;
        return this;
    }
    public set vpcConfig(vpcConfig: CoreToolsVpcConfig  | undefined) {
        this['vpc_config'] = vpcConfig;
    }
    public get vpcConfig(): CoreToolsVpcConfig | undefined {
        return this['vpc_config'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreToolsOutboundNetworkNetworkModeEnum {
    PUBLIC = 'PUBLIC',
    VPC = 'VPC'
}
