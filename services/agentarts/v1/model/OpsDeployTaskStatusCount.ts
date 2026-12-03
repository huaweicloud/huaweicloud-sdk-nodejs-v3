

export class OpsDeployTaskStatusCount {
    public deploying?: number;
    public running?: number;
    public stopping?: number;
    public stopped?: number;
    public starting?: number;
    public fail?: number;
    public deleting?: number;
    private 'access_fail'?: number;
    public constructor() { 
    }
    public withDeploying(deploying: number): OpsDeployTaskStatusCount {
        this['deploying'] = deploying;
        return this;
    }
    public withRunning(running: number): OpsDeployTaskStatusCount {
        this['running'] = running;
        return this;
    }
    public withStopping(stopping: number): OpsDeployTaskStatusCount {
        this['stopping'] = stopping;
        return this;
    }
    public withStopped(stopped: number): OpsDeployTaskStatusCount {
        this['stopped'] = stopped;
        return this;
    }
    public withStarting(starting: number): OpsDeployTaskStatusCount {
        this['starting'] = starting;
        return this;
    }
    public withFail(fail: number): OpsDeployTaskStatusCount {
        this['fail'] = fail;
        return this;
    }
    public withDeleting(deleting: number): OpsDeployTaskStatusCount {
        this['deleting'] = deleting;
        return this;
    }
    public withAccessFail(accessFail: number): OpsDeployTaskStatusCount {
        this['access_fail'] = accessFail;
        return this;
    }
    public set accessFail(accessFail: number  | undefined) {
        this['access_fail'] = accessFail;
    }
    public get accessFail(): number | undefined {
        return this['access_fail'];
    }
}