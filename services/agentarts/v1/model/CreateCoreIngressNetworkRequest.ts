import { CreateCoreIngressNetworkRequestBody } from './CreateCoreIngressNetworkRequestBody';


export class CreateCoreIngressNetworkRequest {
    private 'ingress_id'?: string;
    public body?: CreateCoreIngressNetworkRequestBody;
    public constructor(ingressId?: string) { 
        this['ingress_id'] = ingressId;
    }
    public withIngressId(ingressId: string): CreateCoreIngressNetworkRequest {
        this['ingress_id'] = ingressId;
        return this;
    }
    public set ingressId(ingressId: string  | undefined) {
        this['ingress_id'] = ingressId;
    }
    public get ingressId(): string | undefined {
        return this['ingress_id'];
    }
    public withBody(body: CreateCoreIngressNetworkRequestBody): CreateCoreIngressNetworkRequest {
        this['body'] = body;
        return this;
    }
}