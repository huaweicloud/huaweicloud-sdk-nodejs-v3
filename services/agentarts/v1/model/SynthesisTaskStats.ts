

export class SynthesisTaskStats {
    public total?: number;
    public success?: number;
    public failed?: number;
    public running?: number;
    public pending?: number;
    private 'sample_count'?: number;
    private 'generated_count'?: number;
    public progress?: number;
    public constructor() { 
    }
    public withTotal(total: number): SynthesisTaskStats {
        this['total'] = total;
        return this;
    }
    public withSuccess(success: number): SynthesisTaskStats {
        this['success'] = success;
        return this;
    }
    public withFailed(failed: number): SynthesisTaskStats {
        this['failed'] = failed;
        return this;
    }
    public withRunning(running: number): SynthesisTaskStats {
        this['running'] = running;
        return this;
    }
    public withPending(pending: number): SynthesisTaskStats {
        this['pending'] = pending;
        return this;
    }
    public withSampleCount(sampleCount: number): SynthesisTaskStats {
        this['sample_count'] = sampleCount;
        return this;
    }
    public set sampleCount(sampleCount: number  | undefined) {
        this['sample_count'] = sampleCount;
    }
    public get sampleCount(): number | undefined {
        return this['sample_count'];
    }
    public withGeneratedCount(generatedCount: number): SynthesisTaskStats {
        this['generated_count'] = generatedCount;
        return this;
    }
    public set generatedCount(generatedCount: number  | undefined) {
        this['generated_count'] = generatedCount;
    }
    public get generatedCount(): number | undefined {
        return this['generated_count'];
    }
    public withProgress(progress: number): SynthesisTaskStats {
        this['progress'] = progress;
        return this;
    }
}