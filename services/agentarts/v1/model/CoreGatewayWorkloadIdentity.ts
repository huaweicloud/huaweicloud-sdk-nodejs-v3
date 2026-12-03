

export class CoreGatewayWorkloadIdentity {
    public urn?: string;
    public constructor() { 
    }
    public withUrn(urn: string): CoreGatewayWorkloadIdentity {
        this['urn'] = urn;
        return this;
    }
}