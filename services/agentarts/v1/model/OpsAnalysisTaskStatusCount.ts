

export class OpsAnalysisTaskStatusCount {
    public draft?: number;
    public scheduled?: number;
    public running?: number;
    public paused?: number;
    public completed?: number;
    public fail?: number;
    public stopping?: number;
    public stopped?: number;
    public constructor() { 
    }
    public withDraft(draft: number): OpsAnalysisTaskStatusCount {
        this['draft'] = draft;
        return this;
    }
    public withScheduled(scheduled: number): OpsAnalysisTaskStatusCount {
        this['scheduled'] = scheduled;
        return this;
    }
    public withRunning(running: number): OpsAnalysisTaskStatusCount {
        this['running'] = running;
        return this;
    }
    public withPaused(paused: number): OpsAnalysisTaskStatusCount {
        this['paused'] = paused;
        return this;
    }
    public withCompleted(completed: number): OpsAnalysisTaskStatusCount {
        this['completed'] = completed;
        return this;
    }
    public withFail(fail: number): OpsAnalysisTaskStatusCount {
        this['fail'] = fail;
        return this;
    }
    public withStopping(stopping: number): OpsAnalysisTaskStatusCount {
        this['stopping'] = stopping;
        return this;
    }
    public withStopped(stopped: number): OpsAnalysisTaskStatusCount {
        this['stopped'] = stopped;
        return this;
    }
}