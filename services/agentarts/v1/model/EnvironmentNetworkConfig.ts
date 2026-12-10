import { EnvironmentNetworkConfigVpcConfig } from './EnvironmentNetworkConfigVpcConfig';


export class EnvironmentNetworkConfig {
    private 'network_mode'?: EnvironmentNetworkConfigNetworkModeEnum | string;
    private 'vpc_config'?: EnvironmentNetworkConfigVpcConfig;
    public constructor() { 
    }
    public withNetworkMode(networkMode: EnvironmentNetworkConfigNetworkModeEnum | string): EnvironmentNetworkConfig {
        this['network_mode'] = networkMode;
        return this;
    }
    public set networkMode(networkMode: EnvironmentNetworkConfigNetworkModeEnum | string  | undefined) {
        this['network_mode'] = networkMode;
    }
    public get networkMode(): EnvironmentNetworkConfigNetworkModeEnum | string | undefined {
        return this['network_mode'];
    }
    public withVpcConfig(vpcConfig: EnvironmentNetworkConfigVpcConfig): EnvironmentNetworkConfig {
        this['vpc_config'] = vpcConfig;
        return this;
    }
    public set vpcConfig(vpcConfig: EnvironmentNetworkConfigVpcConfig  | undefined) {
        this['vpc_config'] = vpcConfig;
    }
    public get vpcConfig(): EnvironmentNetworkConfigVpcConfig | undefined {
        return this['vpc_config'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum EnvironmentNetworkConfigNetworkModeEnum {
    PUBLIC = 'PUBLIC',
    VPC = 'VPC'
}
