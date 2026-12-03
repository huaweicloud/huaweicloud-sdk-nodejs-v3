

export class OpsImportTaskOutput {
    private 'task_id'?: string;
    public status?: string;
    public progress?: string;
    private 'success_count'?: string;
    private 'total_count'?: string;
    private 'error_detail'?: string;
    private 'created_at'?: Date;
    public constructor() { 
    }
    public withTaskId(taskId: string): OpsImportTaskOutput {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withStatus(status: string): OpsImportTaskOutput {
        this['status'] = status;
        return this;
    }
    public withProgress(progress: string): OpsImportTaskOutput {
        this['progress'] = progress;
        return this;
    }
    public withSuccessCount(successCount: string): OpsImportTaskOutput {
        this['success_count'] = successCount;
        return this;
    }
    public set successCount(successCount: string  | undefined) {
        this['success_count'] = successCount;
    }
    public get successCount(): string | undefined {
        return this['success_count'];
    }
    public withTotalCount(totalCount: string): OpsImportTaskOutput {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: string  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): string | undefined {
        return this['total_count'];
    }
    public withErrorDetail(errorDetail: string): OpsImportTaskOutput {
        this['error_detail'] = errorDetail;
        return this;
    }
    public set errorDetail(errorDetail: string  | undefined) {
        this['error_detail'] = errorDetail;
    }
    public get errorDetail(): string | undefined {
        return this['error_detail'];
    }
    public withCreatedAt(createdAt: Date): OpsImportTaskOutput {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
}