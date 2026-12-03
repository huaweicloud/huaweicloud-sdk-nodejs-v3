
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsSessionResponse extends SdkResponse {
    private 'session_id'?: string;
    public latency?: number;
    public tokens?: number;
    private 'input_tokens'?: number;
    private 'output_tokens'?: number;
    private 'trace_num'?: number;
    private 'user_id'?: string;
    private 'call_type'?: string;
    private 'start_time'?: number;
    private 'domain_id'?: string;
    private 'resource_id'?: string;
    private 'resource_name'?: string;
    private 'resource_type'?: string;
    public constructor() { 
        super();
    }
    public withSessionId(sessionId: string): ShowOpsSessionResponse {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withLatency(latency: number): ShowOpsSessionResponse {
        this['latency'] = latency;
        return this;
    }
    public withTokens(tokens: number): ShowOpsSessionResponse {
        this['tokens'] = tokens;
        return this;
    }
    public withInputTokens(inputTokens: number): ShowOpsSessionResponse {
        this['input_tokens'] = inputTokens;
        return this;
    }
    public set inputTokens(inputTokens: number  | undefined) {
        this['input_tokens'] = inputTokens;
    }
    public get inputTokens(): number | undefined {
        return this['input_tokens'];
    }
    public withOutputTokens(outputTokens: number): ShowOpsSessionResponse {
        this['output_tokens'] = outputTokens;
        return this;
    }
    public set outputTokens(outputTokens: number  | undefined) {
        this['output_tokens'] = outputTokens;
    }
    public get outputTokens(): number | undefined {
        return this['output_tokens'];
    }
    public withTraceNum(traceNum: number): ShowOpsSessionResponse {
        this['trace_num'] = traceNum;
        return this;
    }
    public set traceNum(traceNum: number  | undefined) {
        this['trace_num'] = traceNum;
    }
    public get traceNum(): number | undefined {
        return this['trace_num'];
    }
    public withUserId(userId: string): ShowOpsSessionResponse {
        this['user_id'] = userId;
        return this;
    }
    public set userId(userId: string  | undefined) {
        this['user_id'] = userId;
    }
    public get userId(): string | undefined {
        return this['user_id'];
    }
    public withCallType(callType: string): ShowOpsSessionResponse {
        this['call_type'] = callType;
        return this;
    }
    public set callType(callType: string  | undefined) {
        this['call_type'] = callType;
    }
    public get callType(): string | undefined {
        return this['call_type'];
    }
    public withStartTime(startTime: number): ShowOpsSessionResponse {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: number  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): number | undefined {
        return this['start_time'];
    }
    public withDomainId(domainId: string): ShowOpsSessionResponse {
        this['domain_id'] = domainId;
        return this;
    }
    public set domainId(domainId: string  | undefined) {
        this['domain_id'] = domainId;
    }
    public get domainId(): string | undefined {
        return this['domain_id'];
    }
    public withResourceId(resourceId: string): ShowOpsSessionResponse {
        this['resource_id'] = resourceId;
        return this;
    }
    public set resourceId(resourceId: string  | undefined) {
        this['resource_id'] = resourceId;
    }
    public get resourceId(): string | undefined {
        return this['resource_id'];
    }
    public withResourceName(resourceName: string): ShowOpsSessionResponse {
        this['resource_name'] = resourceName;
        return this;
    }
    public set resourceName(resourceName: string  | undefined) {
        this['resource_name'] = resourceName;
    }
    public get resourceName(): string | undefined {
        return this['resource_name'];
    }
    public withResourceType(resourceType: string): ShowOpsSessionResponse {
        this['resource_type'] = resourceType;
        return this;
    }
    public set resourceType(resourceType: string  | undefined) {
        this['resource_type'] = resourceType;
    }
    public get resourceType(): string | undefined {
        return this['resource_type'];
    }
}