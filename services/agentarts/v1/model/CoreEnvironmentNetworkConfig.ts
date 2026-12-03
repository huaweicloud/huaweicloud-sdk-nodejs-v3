import { CoreEnvironmentNetworkConfigVpcConfig } from './CoreEnvironmentNetworkConfigVpcConfig';


export class CoreEnvironmentNetworkConfig {
    private 'network_mode'?: CoreEnvironmentNetworkConfigNetworkModeEnum | string;
    private 'vpc_config'?: CoreEnvironmentNetworkConfigVpcConfig;
    public constructor() { 
    }
    public withNetworkMode(networkMode: CoreEnvironmentNetworkConfigNetworkModeEnum | string): CoreEnvironmentNetworkConfig {
        this['network_mode'] = networkMode;
        return this;
    }
    public set networkMode(networkMode: CoreEnvironmentNetworkConfigNetworkModeEnum | string  | undefined) {
        this['network_mode'] = networkMode;
    }
    public get networkMode(): CoreEnvironmentNetworkConfigNetworkModeEnum | string | undefined {
        return this['network_mode'];
    }
    public withVpcConfig(vpcConfig: CoreEnvironmentNetworkConfigVpcConfig): CoreEnvironmentNetworkConfig {
        this['vpc_config'] = vpcConfig;
        return this;
    }
    public set vpcConfig(vpcConfig: CoreEnvironmentNetworkConfigVpcConfig  | undefined) {
        this['vpc_config'] = vpcConfig;
    }
    public get vpcConfig(): CoreEnvironmentNetworkConfigVpcConfig | undefined {
        return this['vpc_config'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreEnvironmentNetworkConfigNetworkModeEnum {
    PUBLIC = 'PUBLIC',
    VPC = 'VPC'
}
