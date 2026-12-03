

export class DebugOpsEvaluatorRequestBodyGevalConfigRubric {
    public score?: number;
    private 'reference_outcome'?: string;
    public constructor(score?: number, referenceOutcome?: string) { 
        this['score'] = score;
        this['reference_outcome'] = referenceOutcome;
    }
    public withScore(score: number): DebugOpsEvaluatorRequestBodyGevalConfigRubric {
        this['score'] = score;
        return this;
    }
    public withReferenceOutcome(referenceOutcome: string): DebugOpsEvaluatorRequestBodyGevalConfigRubric {
        this['reference_outcome'] = referenceOutcome;
        return this;
    }
    public set referenceOutcome(referenceOutcome: string  | undefined) {
        this['reference_outcome'] = referenceOutcome;
    }
    public get referenceOutcome(): string | undefined {
        return this['reference_outcome'];
    }
}