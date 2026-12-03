

export class Label {
    private 'trace_id'?: string;
    private 'span_id'?: string;
    public start?: number;
    private 'last_update_time'?: number;
    private 'label_name'?: string;
    private 'string_value'?: string;
    private 'float_value'?: string;
    public constructor() { 
    }
    public withTraceId(traceId: string): Label {
        this['trace_id'] = traceId;
        return this;
    }
    public set traceId(traceId: string  | undefined) {
        this['trace_id'] = traceId;
    }
    public get traceId(): string | undefined {
        return this['trace_id'];
    }
    public withSpanId(spanId: string): Label {
        this['span_id'] = spanId;
        return this;
    }
    public set spanId(spanId: string  | undefined) {
        this['span_id'] = spanId;
    }
    public get spanId(): string | undefined {
        return this['span_id'];
    }
    public withStart(start: number): Label {
        this['start'] = start;
        return this;
    }
    public withLastUpdateTime(lastUpdateTime: number): Label {
        this['last_update_time'] = lastUpdateTime;
        return this;
    }
    public set lastUpdateTime(lastUpdateTime: number  | undefined) {
        this['last_update_time'] = lastUpdateTime;
    }
    public get lastUpdateTime(): number | undefined {
        return this['last_update_time'];
    }
    public withLabelName(labelName: string): Label {
        this['label_name'] = labelName;
        return this;
    }
    public set labelName(labelName: string  | undefined) {
        this['label_name'] = labelName;
    }
    public get labelName(): string | undefined {
        return this['label_name'];
    }
    public withStringValue(stringValue: string): Label {
        this['string_value'] = stringValue;
        return this;
    }
    public set stringValue(stringValue: string  | undefined) {
        this['string_value'] = stringValue;
    }
    public get stringValue(): string | undefined {
        return this['string_value'];
    }
    public withFloatValue(floatValue: string): Label {
        this['float_value'] = floatValue;
        return this;
    }
    public set floatValue(floatValue: string  | undefined) {
        this['float_value'] = floatValue;
    }
    public get floatValue(): string | undefined {
        return this['float_value'];
    }
}