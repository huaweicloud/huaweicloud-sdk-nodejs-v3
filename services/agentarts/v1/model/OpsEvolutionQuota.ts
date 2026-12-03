

export class OpsEvolutionQuota {
    public type?: string;
    public quota?: number;
    public used?: number;
    public constructor(type?: string, quota?: number, used?: number) { 
        this['type'] = type;
        this['quota'] = quota;
        this['used'] = used;
    }
    public withType(type: string): OpsEvolutionQuota {
        this['type'] = type;
        return this;
    }
    public withQuota(quota: number): OpsEvolutionQuota {
        this['quota'] = quota;
        return this;
    }
    public withUsed(used: number): OpsEvolutionQuota {
        this['used'] = used;
        return this;
    }
}