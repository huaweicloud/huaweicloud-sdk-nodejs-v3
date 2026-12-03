import { CoreGatewayVpcConfig } from './CoreGatewayVpcConfig';


export class CoreGatewayOutboundNetworkConfiguration {
    private 'network_mode'?: CoreGatewayOutboundNetworkConfigurationNetworkModeEnum | string;
    private 'vpc_config'?: CoreGatewayVpcConfig;
    public constructor(networkMode?: string) { 
        this['network_mode'] = networkMode;
    }
    public withNetworkMode(networkMode: CoreGatewayOutboundNetworkConfigurationNetworkModeEnum | string): CoreGatewayOutboundNetworkConfiguration {
        this['network_mode'] = networkMode;
        return this;
    }
    public set networkMode(networkMode: CoreGatewayOutboundNetworkConfigurationNetworkModeEnum | string  | undefined) {
        this['network_mode'] = networkMode;
    }
    public get networkMode(): CoreGatewayOutboundNetworkConfigurationNetworkModeEnum | string | undefined {
        return this['network_mode'];
    }
    public withVpcConfig(vpcConfig: CoreGatewayVpcConfig): CoreGatewayOutboundNetworkConfiguration {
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
export enum CoreGatewayOutboundNetworkConfigurationNetworkModeEnum {
    PUBLIC = 'public',
    VPC = 'vpc'
}
