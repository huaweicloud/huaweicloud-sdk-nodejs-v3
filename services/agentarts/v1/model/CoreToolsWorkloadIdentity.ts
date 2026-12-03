

export class CoreToolsWorkloadIdentity {
    public urn?: string;
    public constructor(urn?: string) { 
        this['urn'] = urn;
    }
    public withUrn(urn: string): CoreToolsWorkloadIdentity {
        this['urn'] = urn;
        return this;
    }
}