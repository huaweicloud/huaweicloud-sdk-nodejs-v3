import { Label } from './Label';


export class SpanInfo {
    private 'trace_id'?: string;
    private 'parent_span_id'?: string;
    private 'span_id'?: string;
    private 'span_type'?: string;
    private 'span_name'?: string;
    private 'status_code'?: string;
    private 'status_message'?: string;
    public input?: string;
    public output?: string;
    public duration?: number;
    private 'session_id'?: string;
    public tokens?: number;
    private 'input_tokens'?: number;
    private 'output_tokens'?: number;
    private 'start_time'?: number;
    private 'call_type'?: string;
    public metadata?: string;
    private 'feedback_operation'?: SpanInfoFeedbackOperationEnum | string;
    public label?: Array<Label>;
    private 'resource_id'?: string;
    private 'resource_name'?: string;
    private 'resource_type'?: string;
    private 'model_name'?: string;
    private 'is_error'?: boolean;
    public constructor() { 
    }
    public withTraceId(traceId: string): SpanInfo {
        this['trace_id'] = traceId;
        return this;
    }
    public set traceId(traceId: string  | undefined) {
        this['trace_id'] = traceId;
    }
    public get traceId(): string | undefined {
        return this['trace_id'];
    }
    public withParentSpanId(parentSpanId: string): SpanInfo {
        this['parent_span_id'] = parentSpanId;
        return this;
    }
    public set parentSpanId(parentSpanId: string  | undefined) {
        this['parent_span_id'] = parentSpanId;
    }
    public get parentSpanId(): string | undefined {
        return this['parent_span_id'];
    }
    public withSpanId(spanId: string): SpanInfo {
        this['span_id'] = spanId;
        return this;
    }
    public set spanId(spanId: string  | undefined) {
        this['span_id'] = spanId;
    }
    public get spanId(): string | undefined {
        return this['span_id'];
    }
    public withSpanType(spanType: string): SpanInfo {
        this['span_type'] = spanType;
        return this;
    }
    public set spanType(spanType: string  | undefined) {
        this['span_type'] = spanType;
    }
    public get spanType(): string | undefined {
        return this['span_type'];
    }
    public withSpanName(spanName: string): SpanInfo {
        this['span_name'] = spanName;
        return this;
    }
    public set spanName(spanName: string  | undefined) {
        this['span_name'] = spanName;
    }
    public get spanName(): string | undefined {
        return this['span_name'];
    }
    public withStatusCode(statusCode: string): SpanInfo {
        this['status_code'] = statusCode;
        return this;
    }
    public set statusCode(statusCode: string  | undefined) {
        this['status_code'] = statusCode;
    }
    public get statusCode(): string | undefined {
        return this['status_code'];
    }
    public withStatusMessage(statusMessage: string): SpanInfo {
        this['status_message'] = statusMessage;
        return this;
    }
    public set statusMessage(statusMessage: string  | undefined) {
        this['status_message'] = statusMessage;
    }
    public get statusMessage(): string | undefined {
        return this['status_message'];
    }
    public withInput(input: string): SpanInfo {
        this['input'] = input;
        return this;
    }
    public withOutput(output: string): SpanInfo {
        this['output'] = output;
        return this;
    }
    public withDuration(duration: number): SpanInfo {
        this['duration'] = duration;
        return this;
    }
    public withSessionId(sessionId: string): SpanInfo {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withTokens(tokens: number): SpanInfo {
        this['tokens'] = tokens;
        return this;
    }
    public withInputTokens(inputTokens: number): SpanInfo {
        this['input_tokens'] = inputTokens;
        return this;
    }
    public set inputTokens(inputTokens: number  | undefined) {
        this['input_tokens'] = inputTokens;
    }
    public get inputTokens(): number | undefined {
        return this['input_tokens'];
    }
    public withOutputTokens(outputTokens: number): SpanInfo {
        this['output_tokens'] = outputTokens;
        return this;
    }
    public set outputTokens(outputTokens: number  | undefined) {
        this['output_tokens'] = outputTokens;
    }
    public get outputTokens(): number | undefined {
        return this['output_tokens'];
    }
    public withStartTime(startTime: number): SpanInfo {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: number  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): number | undefined {
        return this['start_time'];
    }
    public withCallType(callType: string): SpanInfo {
        this['call_type'] = callType;
        return this;
    }
    public set callType(callType: string  | undefined) {
        this['call_type'] = callType;
    }
    public get callType(): string | undefined {
        return this['call_type'];
    }
    public withMetadata(metadata: string): SpanInfo {
        this['metadata'] = metadata;
        return this;
    }
    public withFeedbackOperation(feedbackOperation: SpanInfoFeedbackOperationEnum | string): SpanInfo {
        this['feedback_operation'] = feedbackOperation;
        return this;
    }
    public set feedbackOperation(feedbackOperation: SpanInfoFeedbackOperationEnum | string  | undefined) {
        this['feedback_operation'] = feedbackOperation;
    }
    public get feedbackOperation(): SpanInfoFeedbackOperationEnum | string | undefined {
        return this['feedback_operation'];
    }
    public withLabel(label: Array<Label>): SpanInfo {
        this['label'] = label;
        return this;
    }
    public withResourceId(resourceId: string): SpanInfo {
        this['resource_id'] = resourceId;
        return this;
    }
    public set resourceId(resourceId: string  | undefined) {
        this['resource_id'] = resourceId;
    }
    public get resourceId(): string | undefined {
        return this['resource_id'];
    }
    public withResourceName(resourceName: string): SpanInfo {
        this['resource_name'] = resourceName;
        return this;
    }
    public set resourceName(resourceName: string  | undefined) {
        this['resource_name'] = resourceName;
    }
    public get resourceName(): string | undefined {
        return this['resource_name'];
    }
    public withResourceType(resourceType: string): SpanInfo {
        this['resource_type'] = resourceType;
        return this;
    }
    public set resourceType(resourceType: string  | undefined) {
        this['resource_type'] = resourceType;
    }
    public get resourceType(): string | undefined {
        return this['resource_type'];
    }
    public withModelName(modelName: string): SpanInfo {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
    public withIsError(isError: boolean): SpanInfo {
        this['is_error'] = isError;
        return this;
    }
    public set isError(isError: boolean  | undefined) {
        this['is_error'] = isError;
    }
    public get isError(): boolean | undefined {
        return this['is_error'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum SpanInfoFeedbackOperationEnum {
    LIKE = 'like',
    UNLIKE = 'unlike',
    CANCEL = 'cancel'
}
