

export class OpsAgentTuningTaskStatusCount {
    public draft?: number;
    public running?: number;
    public stopped?: number;
    public success?: number;
    public fail?: number;
    public constructor() { 
    }
    public withDraft(draft: number): OpsAgentTuningTaskStatusCount {
        this['draft'] = draft;
        return this;
    }
    public withRunning(running: number): OpsAgentTuningTaskStatusCount {
        this['running'] = running;
        return this;
    }
    public withStopped(stopped: number): OpsAgentTuningTaskStatusCount {
        this['stopped'] = stopped;
        return this;
    }
    public withSuccess(success: number): OpsAgentTuningTaskStatusCount {
        this['success'] = success;
        return this;
    }
    public withFail(fail: number): OpsAgentTuningTaskStatusCount {
        this['fail'] = fail;
        return this;
    }
}