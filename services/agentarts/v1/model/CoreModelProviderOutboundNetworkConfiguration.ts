import { CoreGatewayOutboundNetworkConfiguration } from './CoreGatewayOutboundNetworkConfiguration';
import { CoreGatewayVpcConfig } from './CoreGatewayVpcConfig';


export class CoreModelProviderOutboundNetworkConfiguration {
    private 'network_mode'?: CoreModelProviderOutboundNetworkConfigurationNetworkModeEnum | string;
    private 'vpc_config'?: CoreGatewayVpcConfig;
    public constructor(networkMode?: string) { 
        this['network_mode'] = networkMode;
    }
    public withNetworkMode(networkMode: CoreModelProviderOutboundNetworkConfigurationNetworkModeEnum | string): CoreModelProviderOutboundNetworkConfiguration {
        this['network_mode'] = networkMode;
        return this;
    }
    public set networkMode(networkMode: CoreModelProviderOutboundNetworkConfigurationNetworkModeEnum | string  | undefined) {
        this['network_mode'] = networkMode;
    }
    public get networkMode(): CoreModelProviderOutboundNetworkConfigurationNetworkModeEnum | string | undefined {
        return this['network_mode'];
    }
    public withVpcConfig(vpcConfig: CoreGatewayVpcConfig): CoreModelProviderOutboundNetworkConfiguration {
        this['vpc_config'] = vpcConfig;
        return this;
    }
    public set vpcConfig(vpcConfig: CoreGatewayVpcConfig  | undefined) {
        this['vpc_config'] = vpcConfig;
    }
    public get vpcConfig(): CoreGatewayVpcConfig | undefined {
        return this['vpc_config'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreModelProviderOutboundNetworkConfigurationNetworkModeEnum {
    PUBLIC = 'public',
    VPC = 'vpc'
}
