

export class TagOpsTraceLabelRequestBody {
    private 'session_id'?: string;
    private 'trace_type'?: string;
    private 'span_id'?: string;
    public label?: { [key: string]: string; };
    public constructor() { 
    }
    public withSessionId(sessionId: string): TagOpsTraceLabelRequestBody {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withTraceType(traceType: string): TagOpsTraceLabelRequestBody {
        this['trace_type'] = traceType;
        return this;
    }
    public set traceType(traceType: string  | undefined) {
        this['trace_type'] = traceType;
    }
    public get traceType(): string | undefined {
        return this['trace_type'];
    }
    public withSpanId(spanId: string): TagOpsTraceLabelRequestBody {
        this['span_id'] = spanId;
        return this;
    }
    public set spanId(spanId: string  | undefined) {
        this['span_id'] = spanId;
    }
    public get spanId(): string | undefined {
        return this['span_id'];
    }
    public withLabel(label: { [key: string]: string; }): TagOpsTraceLabelRequestBody {
        this['label'] = label;
        return this;
    }
}