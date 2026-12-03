

export class SpaceModelNetworkConfigurationResponse {
    private 'network_mode'?: SpaceModelNetworkConfigurationResponseNetworkModeEnum | string;
    private 'gateway_id'?: string;
    private 'vpc_id'?: string;
    private 'subnet_id'?: string;
    private 'security_group_ids'?: Array<string>;
    public constructor(networkMode?: string) { 
        this['network_mode'] = networkMode;
    }
    public withNetworkMode(networkMode: SpaceModelNetworkConfigurationResponseNetworkModeEnum | string): SpaceModelNetworkConfigurationResponse {
        this['network_mode'] = networkMode;
        return this;
    }
    public set networkMode(networkMode: SpaceModelNetworkConfigurationResponseNetworkModeEnum | string  | undefined) {
        this['network_mode'] = networkMode;
    }
    public get networkMode(): SpaceModelNetworkConfigurationResponseNetworkModeEnum | string | undefined {
        return this['network_mode'];
    }
    public withGatewayId(gatewayId: string): SpaceModelNetworkConfigurationResponse {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withVpcId(vpcId: string): SpaceModelNetworkConfigurationResponse {
        this['vpc_id'] = vpcId;
        return this;
    }
    public set vpcId(vpcId: string  | undefined) {
        this['vpc_id'] = vpcId;
    }
    public get vpcId(): string | undefined {
        return this['vpc_id'];
    }
    public withSubnetId(subnetId: string): SpaceModelNetworkConfigurationResponse {
        this['subnet_id'] = subnetId;
        return this;
    }
    public set subnetId(subnetId: string  | undefined) {
        this['subnet_id'] = subnetId;
    }
    public get subnetId(): string | undefined {
        return this['subnet_id'];
    }
    public withSecurityGroupIds(securityGroupIds: Array<string>): SpaceModelNetworkConfigurationResponse {
        this['security_group_ids'] = securityGroupIds;
        return this;
    }
    public set securityGroupIds(securityGroupIds: Array<string>  | undefined) {
        this['security_group_ids'] = securityGroupIds;
    }
    public get securityGroupIds(): Array<string> | undefined {
        return this['security_group_ids'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum SpaceModelNetworkConfigurationResponseNetworkModeEnum {
    VPC = 'vpc'
}
