

export class OpsEvaluationItemEvaluation {
    private 'evaluator_id'?: string;
    private 'evaluator_version'?: string;
    private 'evaluator_name'?: string;
    public score?: number;
    public reason?: string;
    private 'latency_s'?: number;
    private 'status_code'?: string;
    public error?: string;
    private 'retry_count'?: number;
    private 'created_at'?: Date;
    public correction?: object;
    public constructor() { 
    }
    public withEvaluatorId(evaluatorId: string): OpsEvaluationItemEvaluation {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withEvaluatorVersion(evaluatorVersion: string): OpsEvaluationItemEvaluation {
        this['evaluator_version'] = evaluatorVersion;
        return this;
    }
    public set evaluatorVersion(evaluatorVersion: string  | undefined) {
        this['evaluator_version'] = evaluatorVersion;
    }
    public get evaluatorVersion(): string | undefined {
        return this['evaluator_version'];
    }
    public withEvaluatorName(evaluatorName: string): OpsEvaluationItemEvaluation {
        this['evaluator_name'] = evaluatorName;
        return this;
    }
    public set evaluatorName(evaluatorName: string  | undefined) {
        this['evaluator_name'] = evaluatorName;
    }
    public get evaluatorName(): string | undefined {
        return this['evaluator_name'];
    }
    public withScore(score: number): OpsEvaluationItemEvaluation {
        this['score'] = score;
        return this;
    }
    public withReason(reason: string): OpsEvaluationItemEvaluation {
        this['reason'] = reason;
        return this;
    }
    public withLatencyS(latencyS: number): OpsEvaluationItemEvaluation {
        this['latency_s'] = latencyS;
        return this;
    }
    public set latencyS(latencyS: number  | undefined) {
        this['latency_s'] = latencyS;
    }
    public get latencyS(): number | undefined {
        return this['latency_s'];
    }
    public withStatusCode(statusCode: string): OpsEvaluationItemEvaluation {
        this['status_code'] = statusCode;
        return this;
    }
    public set statusCode(statusCode: string  | undefined) {
        this['status_code'] = statusCode;
    }
    public get statusCode(): string | undefined {
        return this['status_code'];
    }
    public withError(error: string): OpsEvaluationItemEvaluation {
        this['error'] = error;
        return this;
    }
    public withRetryCount(retryCount: number): OpsEvaluationItemEvaluation {
        this['retry_count'] = retryCount;
        return this;
    }
    public set retryCount(retryCount: number  | undefined) {
        this['retry_count'] = retryCount;
    }
    public get retryCount(): number | undefined {
        return this['retry_count'];
    }
    public withCreatedAt(createdAt: Date): OpsEvaluationItemEvaluation {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withCorrection(correction: object): OpsEvaluationItemEvaluation {
        this['correction'] = correction;
        return this;
    }
}