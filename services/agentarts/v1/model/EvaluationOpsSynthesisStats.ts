

export class EvaluationOpsSynthesisStats {
    public total?: number;
    public progress?: number;
    public success?: number;
    public failed?: number;
    public running?: number;
    public pending?: number;
    public constructor() { 
    }
    public withTotal(total: number): EvaluationOpsSynthesisStats {
        this['total'] = total;
        return this;
    }
    public withProgress(progress: number): EvaluationOpsSynthesisStats {
        this['progress'] = progress;
        return this;
    }
    public withSuccess(success: number): EvaluationOpsSynthesisStats {
        this['success'] = success;
        return this;
    }
    public withFailed(failed: number): EvaluationOpsSynthesisStats {
        this['failed'] = failed;
        return this;
    }
    public withRunning(running: number): EvaluationOpsSynthesisStats {
        this['running'] = running;
        return this;
    }
    public withPending(pending: number): EvaluationOpsSynthesisStats {
        this['pending'] = pending;
        return this;
    }
}