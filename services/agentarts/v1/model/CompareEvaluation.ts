import { OpsCorrection } from './OpsCorrection';


export class CompareEvaluation {
    private 'evaluator_id'?: string;
    private 'evaluator_version'?: string;
    public score?: number;
    public reason?: string;
    private 'latency_s'?: number;
    private 'status_code'?: CompareEvaluationStatusCodeEnum | string;
    public error?: string;
    private 'input_token_usage'?: number;
    private 'output_token_usage'?: number;
    public correction?: { [key: string]: OpsCorrection; };
    private 'retry_count'?: number;
    private 'created_at'?: Date;
    private 'evaluator_name'?: string;
    public constructor() { 
    }
    public withEvaluatorId(evaluatorId: string): CompareEvaluation {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withEvaluatorVersion(evaluatorVersion: string): CompareEvaluation {
        this['evaluator_version'] = evaluatorVersion;
        return this;
    }
    public set evaluatorVersion(evaluatorVersion: string  | undefined) {
        this['evaluator_version'] = evaluatorVersion;
    }
    public get evaluatorVersion(): string | undefined {
        return this['evaluator_version'];
    }
    public withScore(score: number): CompareEvaluation {
        this['score'] = score;
        return this;
    }
    public withReason(reason: string): CompareEvaluation {
        this['reason'] = reason;
        return this;
    }
    public withLatencyS(latencyS: number): CompareEvaluation {
        this['latency_s'] = latencyS;
        return this;
    }
    public set latencyS(latencyS: number  | undefined) {
        this['latency_s'] = latencyS;
    }
    public get latencyS(): number | undefined {
        return this['latency_s'];
    }
    public withStatusCode(statusCode: CompareEvaluationStatusCodeEnum | string): CompareEvaluation {
        this['status_code'] = statusCode;
        return this;
    }
    public set statusCode(statusCode: CompareEvaluationStatusCodeEnum | string  | undefined) {
        this['status_code'] = statusCode;
    }
    public get statusCode(): CompareEvaluationStatusCodeEnum | string | undefined {
        return this['status_code'];
    }
    public withError(error: string): CompareEvaluation {
        this['error'] = error;
        return this;
    }
    public withInputTokenUsage(inputTokenUsage: number): CompareEvaluation {
        this['input_token_usage'] = inputTokenUsage;
        return this;
    }
    public set inputTokenUsage(inputTokenUsage: number  | undefined) {
        this['input_token_usage'] = inputTokenUsage;
    }
    public get inputTokenUsage(): number | undefined {
        return this['input_token_usage'];
    }
    public withOutputTokenUsage(outputTokenUsage: number): CompareEvaluation {
        this['output_token_usage'] = outputTokenUsage;
        return this;
    }
    public set outputTokenUsage(outputTokenUsage: number  | undefined) {
        this['output_token_usage'] = outputTokenUsage;
    }
    public get outputTokenUsage(): number | undefined {
        return this['output_token_usage'];
    }
    public withCorrection(correction: { [key: string]: OpsCorrection; }): CompareEvaluation {
        this['correction'] = correction;
        return this;
    }
    public withRetryCount(retryCount: number): CompareEvaluation {
        this['retry_count'] = retryCount;
        return this;
    }
    public set retryCount(retryCount: number  | undefined) {
        this['retry_count'] = retryCount;
    }
    public get retryCount(): number | undefined {
        return this['retry_count'];
    }
    public withCreatedAt(createdAt: Date): CompareEvaluation {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withEvaluatorName(evaluatorName: string): CompareEvaluation {
        this['evaluator_name'] = evaluatorName;
        return this;
    }
    public set evaluatorName(evaluatorName: string  | undefined) {
        this['evaluator_name'] = evaluatorName;
    }
    public get evaluatorName(): string | undefined {
        return this['evaluator_name'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CompareEvaluationStatusCodeEnum {
    SUCCESS = 'SUCCESS',
    FAILED = 'FAILED'
}
