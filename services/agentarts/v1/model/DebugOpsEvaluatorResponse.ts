
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class DebugOpsEvaluatorResponse extends SdkResponse {
    private 'status_code'?: number;
    public error?: string;
    public score?: number;
    public reason?: string;
    private 'input_token_usage'?: number;
    private 'output_token_usage'?: number;
    public latency?: number;
    public id?: string;
    private 'account_id'?: string;
    private 'task_id'?: string;
    private 'item_id'?: string;
    private 'session_id'?: string;
    private 'evaluator_id'?: string;
    private 'evaluator_version'?: string;
    private 'evaluator_type'?: number;
    private 'evaluator_turn_type'?: string;
    private 'evaluator_content_type'?: string;
    private 'is_free'?: boolean;
    public constructor() { 
        super();
    }
    public withStatusCode(statusCode: number): DebugOpsEvaluatorResponse {
        this['status_code'] = statusCode;
        return this;
    }
    public set statusCode(statusCode: number  | undefined) {
        this['status_code'] = statusCode;
    }
    public get statusCode(): number | undefined {
        return this['status_code'];
    }
    public withError(error: string): DebugOpsEvaluatorResponse {
        this['error'] = error;
        return this;
    }
    public withScore(score: number): DebugOpsEvaluatorResponse {
        this['score'] = score;
        return this;
    }
    public withReason(reason: string): DebugOpsEvaluatorResponse {
        this['reason'] = reason;
        return this;
    }
    public withInputTokenUsage(inputTokenUsage: number): DebugOpsEvaluatorResponse {
        this['input_token_usage'] = inputTokenUsage;
        return this;
    }
    public set inputTokenUsage(inputTokenUsage: number  | undefined) {
        this['input_token_usage'] = inputTokenUsage;
    }
    public get inputTokenUsage(): number | undefined {
        return this['input_token_usage'];
    }
    public withOutputTokenUsage(outputTokenUsage: number): DebugOpsEvaluatorResponse {
        this['output_token_usage'] = outputTokenUsage;
        return this;
    }
    public set outputTokenUsage(outputTokenUsage: number  | undefined) {
        this['output_token_usage'] = outputTokenUsage;
    }
    public get outputTokenUsage(): number | undefined {
        return this['output_token_usage'];
    }
    public withLatency(latency: number): DebugOpsEvaluatorResponse {
        this['latency'] = latency;
        return this;
    }
    public withId(id: string): DebugOpsEvaluatorResponse {
        this['id'] = id;
        return this;
    }
    public withAccountId(accountId: string): DebugOpsEvaluatorResponse {
        this['account_id'] = accountId;
        return this;
    }
    public set accountId(accountId: string  | undefined) {
        this['account_id'] = accountId;
    }
    public get accountId(): string | undefined {
        return this['account_id'];
    }
    public withTaskId(taskId: string): DebugOpsEvaluatorResponse {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withItemId(itemId: string): DebugOpsEvaluatorResponse {
        this['item_id'] = itemId;
        return this;
    }
    public set itemId(itemId: string  | undefined) {
        this['item_id'] = itemId;
    }
    public get itemId(): string | undefined {
        return this['item_id'];
    }
    public withSessionId(sessionId: string): DebugOpsEvaluatorResponse {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withEvaluatorId(evaluatorId: string): DebugOpsEvaluatorResponse {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withEvaluatorVersion(evaluatorVersion: string): DebugOpsEvaluatorResponse {
        this['evaluator_version'] = evaluatorVersion;
        return this;
    }
    public set evaluatorVersion(evaluatorVersion: string  | undefined) {
        this['evaluator_version'] = evaluatorVersion;
    }
    public get evaluatorVersion(): string | undefined {
        return this['evaluator_version'];
    }
    public withEvaluatorType(evaluatorType: number): DebugOpsEvaluatorResponse {
        this['evaluator_type'] = evaluatorType;
        return this;
    }
    public set evaluatorType(evaluatorType: number  | undefined) {
        this['evaluator_type'] = evaluatorType;
    }
    public get evaluatorType(): number | undefined {
        return this['evaluator_type'];
    }
    public withEvaluatorTurnType(evaluatorTurnType: string): DebugOpsEvaluatorResponse {
        this['evaluator_turn_type'] = evaluatorTurnType;
        return this;
    }
    public set evaluatorTurnType(evaluatorTurnType: string  | undefined) {
        this['evaluator_turn_type'] = evaluatorTurnType;
    }
    public get evaluatorTurnType(): string | undefined {
        return this['evaluator_turn_type'];
    }
    public withEvaluatorContentType(evaluatorContentType: string): DebugOpsEvaluatorResponse {
        this['evaluator_content_type'] = evaluatorContentType;
        return this;
    }
    public set evaluatorContentType(evaluatorContentType: string  | undefined) {
        this['evaluator_content_type'] = evaluatorContentType;
    }
    public get evaluatorContentType(): string | undefined {
        return this['evaluator_content_type'];
    }
    public withIsFree(isFree: boolean): DebugOpsEvaluatorResponse {
        this['is_free'] = isFree;
        return this;
    }
    public set isFree(isFree: boolean  | undefined) {
        this['is_free'] = isFree;
    }
    public get isFree(): boolean | undefined {
        return this['is_free'];
    }
}