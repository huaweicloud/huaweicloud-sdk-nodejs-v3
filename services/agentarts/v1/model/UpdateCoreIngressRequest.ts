import { UpdateIngressRequestBody } from './UpdateIngressRequestBody';


export class UpdateCoreIngressRequest {
    private 'ingress_id'?: string;
    public body?: UpdateIngressRequestBody;
    public constructor(ingressId?: string) { 
        this['ingress_id'] = ingressId;
    }
    public withIngressId(ingressId: string): UpdateCoreIngressRequest {
        this['ingress_id'] = ingressId;
        return this;
    }
    public set ingressId(ingressId: string  | undefined) {
        this['ingress_id'] = ingressId;
    }
    public get ingressId(): string | undefined {
        return this['ingress_id'];
    }
    public withBody(body: UpdateIngressRequestBody): UpdateCoreIngressRequest {
        this['body'] = body;
        return this;
    }
}