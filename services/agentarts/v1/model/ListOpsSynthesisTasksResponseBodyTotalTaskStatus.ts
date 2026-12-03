

export class ListOpsSynthesisTasksResponseBodyTotalTaskStatus {
    public success?: number;
    private 'partial_success'?: number;
    public running?: number;
    public pending?: number;
    public failed?: number;
    public stopped?: number;
    public constructor() { 
    }
    public withSuccess(success: number): ListOpsSynthesisTasksResponseBodyTotalTaskStatus {
        this['success'] = success;
        return this;
    }
    public withPartialSuccess(partialSuccess: number): ListOpsSynthesisTasksResponseBodyTotalTaskStatus {
        this['partial_success'] = partialSuccess;
        return this;
    }
    public set partialSuccess(partialSuccess: number  | undefined) {
        this['partial_success'] = partialSuccess;
    }
    public get partialSuccess(): number | undefined {
        return this['partial_success'];
    }
    public withRunning(running: number): ListOpsSynthesisTasksResponseBodyTotalTaskStatus {
        this['running'] = running;
        return this;
    }
    public withPending(pending: number): ListOpsSynthesisTasksResponseBodyTotalTaskStatus {
        this['pending'] = pending;
        return this;
    }
    public withFailed(failed: number): ListOpsSynthesisTasksResponseBodyTotalTaskStatus {
        this['failed'] = failed;
        return this;
    }
    public withStopped(stopped: number): ListOpsSynthesisTasksResponseBodyTotalTaskStatus {
        this['stopped'] = stopped;
        return this;
    }
}