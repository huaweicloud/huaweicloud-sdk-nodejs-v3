

export class DeleteCoreIngressRequest {
    private 'ingress_id'?: string;
    public constructor(ingressId?: string) { 
        this['ingress_id'] = ingressId;
    }
    public withIngressId(ingressId: string): DeleteCoreIngressRequest {
        this['ingress_id'] = ingressId;
        return this;
    }
    public set ingressId(ingressId: string  | undefined) {
        this['ingress_id'] = ingressId;
    }
    public get ingressId(): string | undefined {
        return this['ingress_id'];
    }
}