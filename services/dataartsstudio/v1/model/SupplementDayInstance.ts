

export class SupplementDayInstance {
    public id?: number;
    public status?: string;
    private 'task_id'?: number;
    private 'task_name'?: string;
    private 'plan_time'?: number;
    private 'submit_time'?: number;
    private 'start_time'?: number;
    private 'end_time'?: number;
    private 'error_job_count'?: number;
    private 'schedu_type'?: number;
    public version?: number;
    private 'force_success'?: boolean;
    private 'ignore_success'?: boolean;
    public constructor() { 
    }
    public withId(id: number): SupplementDayInstance {
        this['id'] = id;
        return this;
    }
    public withStatus(status: string): SupplementDayInstance {
        this['status'] = status;
        return this;
    }
    public withTaskId(taskId: number): SupplementDayInstance {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: number  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): number | undefined {
        return this['task_id'];
    }
    public withTaskName(taskName: string): SupplementDayInstance {
        this['task_name'] = taskName;
        return this;
    }
    public set taskName(taskName: string  | undefined) {
        this['task_name'] = taskName;
    }
    public get taskName(): string | undefined {
        return this['task_name'];
    }
    public withPlanTime(planTime: number): SupplementDayInstance {
        this['plan_time'] = planTime;
        return this;
    }
    public set planTime(planTime: number  | undefined) {
        this['plan_time'] = planTime;
    }
    public get planTime(): number | undefined {
        return this['plan_time'];
    }
    public withSubmitTime(submitTime: number): SupplementDayInstance {
        this['submit_time'] = submitTime;
        return this;
    }
    public set submitTime(submitTime: number  | undefined) {
        this['submit_time'] = submitTime;
    }
    public get submitTime(): number | undefined {
        return this['submit_time'];
    }
    public withStartTime(startTime: number): SupplementDayInstance {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: number  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): number | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: number): SupplementDayInstance {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: number  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): number | undefined {
        return this['end_time'];
    }
    public withErrorJobCount(errorJobCount: number): SupplementDayInstance {
        this['error_job_count'] = errorJobCount;
        return this;
    }
    public set errorJobCount(errorJobCount: number  | undefined) {
        this['error_job_count'] = errorJobCount;
    }
    public get errorJobCount(): number | undefined {
        return this['error_job_count'];
    }
    public withScheduType(scheduType: number): SupplementDayInstance {
        this['schedu_type'] = scheduType;
        return this;
    }
    public set scheduType(scheduType: number  | undefined) {
        this['schedu_type'] = scheduType;
    }
    public get scheduType(): number | undefined {
        return this['schedu_type'];
    }
    public withVersion(version: number): SupplementDayInstance {
        this['version'] = version;
        return this;
    }
    public withForceSuccess(forceSuccess: boolean): SupplementDayInstance {
        this['force_success'] = forceSuccess;
        return this;
    }
    public set forceSuccess(forceSuccess: boolean  | undefined) {
        this['force_success'] = forceSuccess;
    }
    public get forceSuccess(): boolean | undefined {
        return this['force_success'];
    }
    public withIgnoreSuccess(ignoreSuccess: boolean): SupplementDayInstance {
        this['ignore_success'] = ignoreSuccess;
        return this;
    }
    public set ignoreSuccess(ignoreSuccess: boolean  | undefined) {
        this['ignore_success'] = ignoreSuccess;
    }
    public get ignoreSuccess(): boolean | undefined {
        return this['ignore_success'];
    }
}