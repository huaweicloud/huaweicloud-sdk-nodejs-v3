

export class ShowWorkloadStatisticsRequest {
    private 'pool_name'?: string;
    public hostip?: Array<string>;
    public constructor(poolName?: string) { 
        this['pool_name'] = poolName;
    }
    public withPoolName(poolName: string): ShowWorkloadStatisticsRequest {
        this['pool_name'] = poolName;
        return this;
    }
    public set poolName(poolName: string  | undefined) {
        this['pool_name'] = poolName;
    }
    public get poolName(): string | undefined {
        return this['pool_name'];
    }
    public withHostip(hostip: Array<string>): ShowWorkloadStatisticsRequest {
        this['hostip'] = hostip;
        return this;
    }
}