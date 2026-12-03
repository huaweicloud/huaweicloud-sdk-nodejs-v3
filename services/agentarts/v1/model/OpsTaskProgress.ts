

export class OpsTaskProgress {
    public total?: number;
    public progressed?: number;
    private 'progress_rate'?: number;
    public constructor() { 
    }
    public withTotal(total: number): OpsTaskProgress {
        this['total'] = total;
        return this;
    }
    public withProgressed(progressed: number): OpsTaskProgress {
        this['progressed'] = progressed;
        return this;
    }
    public withProgressRate(progressRate: number): OpsTaskProgress {
        this['progress_rate'] = progressRate;
        return this;
    }
    public set progressRate(progressRate: number  | undefined) {
        this['progress_rate'] = progressRate;
    }
    public get progressRate(): number | undefined {
        return this['progress_rate'];
    }
}