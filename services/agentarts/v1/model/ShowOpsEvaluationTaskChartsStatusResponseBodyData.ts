

export class ShowOpsEvaluationTaskChartsStatusResponseBodyData {
    private 'success_count'?: number;
    private 'fail_count'?: number;
    private 'total_count'?: number;
    public constructor(successCount?: number, failCount?: number, totalCount?: number) { 
        this['success_count'] = successCount;
        this['fail_count'] = failCount;
        this['total_count'] = totalCount;
    }
    public withSuccessCount(successCount: number): ShowOpsEvaluationTaskChartsStatusResponseBodyData {
        this['success_count'] = successCount;
        return this;
    }
    public set successCount(successCount: number  | undefined) {
        this['success_count'] = successCount;
    }
    public get successCount(): number | undefined {
        return this['success_count'];
    }
    public withFailCount(failCount: number): ShowOpsEvaluationTaskChartsStatusResponseBodyData {
        this['fail_count'] = failCount;
        return this;
    }
    public set failCount(failCount: number  | undefined) {
        this['fail_count'] = failCount;
    }
    public get failCount(): number | undefined {
        return this['fail_count'];
    }
    public withTotalCount(totalCount: number): ShowOpsEvaluationTaskChartsStatusResponseBodyData {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
}