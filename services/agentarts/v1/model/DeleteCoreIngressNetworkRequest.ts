

export class DeleteCoreIngressNetworkRequest {
    private 'ingress_id'?: string;
    private 'vpc_ingress_network_id'?: string;
    public constructor(ingressId?: string, vpcIngressNetworkId?: string) { 
        this['ingress_id'] = ingressId;
        this['vpc_ingress_network_id'] = vpcIngressNetworkId;
    }
    public withIngressId(ingressId: string): DeleteCoreIngressNetworkRequest {
        this['ingress_id'] = ingressId;
        return this;
    }
    public set ingressId(ingressId: string  | undefined) {
        this['ingress_id'] = ingressId;
    }
    public get ingressId(): string | undefined {
        return this['ingress_id'];
    }
    public withVpcIngressNetworkId(vpcIngressNetworkId: string): DeleteCoreIngressNetworkRequest {
        this['vpc_ingress_network_id'] = vpcIngressNetworkId;
        return this;
    }
    public set vpcIngressNetworkId(vpcIngressNetworkId: string  | undefined) {
        this['vpc_ingress_network_id'] = vpcIngressNetworkId;
    }
    public get vpcIngressNetworkId(): string | undefined {
        return this['vpc_ingress_network_id'];
    }
}