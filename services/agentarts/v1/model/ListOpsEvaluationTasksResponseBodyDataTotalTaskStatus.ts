

export class ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus {
    public success?: number;
    private 'partial_success'?: number;
    public running?: number;
    public pending?: number;
    public failed?: number;
    public stopped?: number;
    public constructor() { 
    }
    public withSuccess(success: number): ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus {
        this['success'] = success;
        return this;
    }
    public withPartialSuccess(partialSuccess: number): ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus {
        this['partial_success'] = partialSuccess;
        return this;
    }
    public set partialSuccess(partialSuccess: number  | undefined) {
        this['partial_success'] = partialSuccess;
    }
    public get partialSuccess(): number | undefined {
        return this['partial_success'];
    }
    public withRunning(running: number): ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus {
        this['running'] = running;
        return this;
    }
    public withPending(pending: number): ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus {
        this['pending'] = pending;
        return this;
    }
    public withFailed(failed: number): ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus {
        this['failed'] = failed;
        return this;
    }
    public withStopped(stopped: number): ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus {
        this['stopped'] = stopped;
        return this;
    }
}