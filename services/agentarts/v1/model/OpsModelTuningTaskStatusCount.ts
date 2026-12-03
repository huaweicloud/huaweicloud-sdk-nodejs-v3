

export class OpsModelTuningTaskStatusCount {
    public draft?: number;
    public training?: number;
    public stopping?: number;
    public stopped?: number;
    public success?: number;
    public fail?: number;
    public deleting?: number;
    public constructor() { 
    }
    public withDraft(draft: number): OpsModelTuningTaskStatusCount {
        this['draft'] = draft;
        return this;
    }
    public withTraining(training: number): OpsModelTuningTaskStatusCount {
        this['training'] = training;
        return this;
    }
    public withStopping(stopping: number): OpsModelTuningTaskStatusCount {
        this['stopping'] = stopping;
        return this;
    }
    public withStopped(stopped: number): OpsModelTuningTaskStatusCount {
        this['stopped'] = stopped;
        return this;
    }
    public withSuccess(success: number): OpsModelTuningTaskStatusCount {
        this['success'] = success;
        return this;
    }
    public withFail(fail: number): OpsModelTuningTaskStatusCount {
        this['fail'] = fail;
        return this;
    }
    public withDeleting(deleting: number): OpsModelTuningTaskStatusCount {
        this['deleting'] = deleting;
        return this;
    }
}