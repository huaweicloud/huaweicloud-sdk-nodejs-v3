

export class OpsAnalysisTaskInstanceStatusCount {
    public scheduled?: number;
    public running?: number;
    public skipped?: number;
    public success?: number;
    public fail?: number;
    public stopped?: number;
    public constructor() { 
    }
    public withScheduled(scheduled: number): OpsAnalysisTaskInstanceStatusCount {
        this['scheduled'] = scheduled;
        return this;
    }
    public withRunning(running: number): OpsAnalysisTaskInstanceStatusCount {
        this['running'] = running;
        return this;
    }
    public withSkipped(skipped: number): OpsAnalysisTaskInstanceStatusCount {
        this['skipped'] = skipped;
        return this;
    }
    public withSuccess(success: number): OpsAnalysisTaskInstanceStatusCount {
        this['success'] = success;
        return this;
    }
    public withFail(fail: number): OpsAnalysisTaskInstanceStatusCount {
        this['fail'] = fail;
        return this;
    }
    public withStopped(stopped: number): OpsAnalysisTaskInstanceStatusCount {
        this['stopped'] = stopped;
        return this;
    }
}