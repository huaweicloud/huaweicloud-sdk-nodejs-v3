

export class QuotaItem {
    private 'task_type'?: string;
    private 'total_task_count'?: number;
    private 'free_task_quota_limit'?: number;
    public constructor(taskType?: string, totalTaskCount?: number, freeTaskQuotaLimit?: number) { 
        this['task_type'] = taskType;
        this['total_task_count'] = totalTaskCount;
        this['free_task_quota_limit'] = freeTaskQuotaLimit;
    }
    public withTaskType(taskType: string): QuotaItem {
        this['task_type'] = taskType;
        return this;
    }
    public set taskType(taskType: string  | undefined) {
        this['task_type'] = taskType;
    }
    public get taskType(): string | undefined {
        return this['task_type'];
    }
    public withTotalTaskCount(totalTaskCount: number): QuotaItem {
        this['total_task_count'] = totalTaskCount;
        return this;
    }
    public set totalTaskCount(totalTaskCount: number  | undefined) {
        this['total_task_count'] = totalTaskCount;
    }
    public get totalTaskCount(): number | undefined {
        return this['total_task_count'];
    }
    public withFreeTaskQuotaLimit(freeTaskQuotaLimit: number): QuotaItem {
        this['free_task_quota_limit'] = freeTaskQuotaLimit;
        return this;
    }
    public set freeTaskQuotaLimit(freeTaskQuotaLimit: number  | undefined) {
        this['free_task_quota_limit'] = freeTaskQuotaLimit;
    }
    public get freeTaskQuotaLimit(): number | undefined {
        return this['free_task_quota_limit'];
    }
}