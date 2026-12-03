

export class UpdateOpsEvaluationTaskResultRequestBodyCorrection {
    public reason?: string;
    public score?: number;
    public constructor(reason?: string, score?: number) { 
        this['reason'] = reason;
        this['score'] = score;
    }
    public withReason(reason: string): UpdateOpsEvaluationTaskResultRequestBodyCorrection {
        this['reason'] = reason;
        return this;
    }
    public withScore(score: number): UpdateOpsEvaluationTaskResultRequestBodyCorrection {
        this['score'] = score;
        return this;
    }
}