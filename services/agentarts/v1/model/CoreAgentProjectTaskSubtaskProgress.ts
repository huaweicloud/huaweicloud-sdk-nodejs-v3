

export class CoreAgentProjectTaskSubtaskProgress {
    public total?: number;
    public running?: number;
    public completed?: number;
    public failed?: number;
    public stopped?: number;
    public constructor(total?: number, running?: number, completed?: number, failed?: number, stopped?: number) { 
        this['total'] = total;
        this['running'] = running;
        this['completed'] = completed;
        this['failed'] = failed;
        this['stopped'] = stopped;
    }
    public withTotal(total: number): CoreAgentProjectTaskSubtaskProgress {
        this['total'] = total;
        return this;
    }
    public withRunning(running: number): CoreAgentProjectTaskSubtaskProgress {
        this['running'] = running;
        return this;
    }
    public withCompleted(completed: number): CoreAgentProjectTaskSubtaskProgress {
        this['completed'] = completed;
        return this;
    }
    public withFailed(failed: number): CoreAgentProjectTaskSubtaskProgress {
        this['failed'] = failed;
        return this;
    }
    public withStopped(stopped: number): CoreAgentProjectTaskSubtaskProgress {
        this['stopped'] = stopped;
        return this;
    }
}