

export class CoreSpacePrivateNetworkRequestBody {
    public enable?: boolean;
    private 'vpc_id'?: string;
    private 'subnet_id'?: string;
    public constructor(enable?: boolean, vpcId?: string, subnetId?: string) { 
        this['enable'] = enable;
        this['vpc_id'] = vpcId;
        this['subnet_id'] = subnetId;
    }
    public withEnable(enable: boolean): CoreSpacePrivateNetworkRequestBody {
        this['enable'] = enable;
        return this;
    }
    public withVpcId(vpcId: string): CoreSpacePrivateNetworkRequestBody {
        this['vpc_id'] = vpcId;
        return this;
    }
    public set vpcId(vpcId: string  | undefined) {
        this['vpc_id'] = vpcId;
    }
    public get vpcId(): string | undefined {
        return this['vpc_id'];
    }
    public withSubnetId(subnetId: string): CoreSpacePrivateNetworkRequestBody {
        this['subnet_id'] = subnetId;
        return this;
    }
    public set subnetId(subnetId: string  | undefined) {
        this['subnet_id'] = subnetId;
    }
    public get subnetId(): string | undefined {
        return this['subnet_id'];
    }
}