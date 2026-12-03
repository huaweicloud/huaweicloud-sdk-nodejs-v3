

export class OpsFailureSpan {
    private 'trace_id'?: string;
    private 'span_id'?: string;
    private 'error_sub_category_name'?: string;
    public evidence?: string;
    public constructor() { 
    }
    public withTraceId(traceId: string): OpsFailureSpan {
        this['trace_id'] = traceId;
        return this;
    }
    public set traceId(traceId: string  | undefined) {
        this['trace_id'] = traceId;
    }
    public get traceId(): string | undefined {
        return this['trace_id'];
    }
    public withSpanId(spanId: string): OpsFailureSpan {
        this['span_id'] = spanId;
        return this;
    }
    public set spanId(spanId: string  | undefined) {
        this['span_id'] = spanId;
    }
    public get spanId(): string | undefined {
        return this['span_id'];
    }
    public withErrorSubCategoryName(errorSubCategoryName: string): OpsFailureSpan {
        this['error_sub_category_name'] = errorSubCategoryName;
        return this;
    }
    public set errorSubCategoryName(errorSubCategoryName: string  | undefined) {
        this['error_sub_category_name'] = errorSubCategoryName;
    }
    public get errorSubCategoryName(): string | undefined {
        return this['error_sub_category_name'];
    }
    public withEvidence(evidence: string): OpsFailureSpan {
        this['evidence'] = evidence;
        return this;
    }
}