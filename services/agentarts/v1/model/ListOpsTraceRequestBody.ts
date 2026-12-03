import { FilterParam } from './FilterParam';
import { ListFilterParam } from './ListFilterParam';


export class ListOpsTraceRequestBody {
    private 'start_time'?: number;
    private 'end_time'?: number;
    private 'resource_id'?: string;
    private 'resource_type'?: string;
    private 'trace_id'?: string;
    private 'status_code'?: string;
    private 'session_id'?: string;
    private 'span_type'?: string;
    public input?: string;
    public output?: string;
    public like?: number;
    public label?: { [key: string]: string; };
    private 'page_no'?: number;
    private 'page_size'?: number;
    private 'filter_sign'?: string;
    private 'label_filter'?: Array<FilterParam>;
    public filter?: Array<ListFilterParam>;
    public constructor() { 
    }
    public withStartTime(startTime: number): ListOpsTraceRequestBody {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: number  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): number | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: number): ListOpsTraceRequestBody {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: number  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): number | undefined {
        return this['end_time'];
    }
    public withResourceId(resourceId: string): ListOpsTraceRequestBody {
        this['resource_id'] = resourceId;
        return this;
    }
    public set resourceId(resourceId: string  | undefined) {
        this['resource_id'] = resourceId;
    }
    public get resourceId(): string | undefined {
        return this['resource_id'];
    }
    public withResourceType(resourceType: string): ListOpsTraceRequestBody {
        this['resource_type'] = resourceType;
        return this;
    }
    public set resourceType(resourceType: string  | undefined) {
        this['resource_type'] = resourceType;
    }
    public get resourceType(): string | undefined {
        return this['resource_type'];
    }
    public withTraceId(traceId: string): ListOpsTraceRequestBody {
        this['trace_id'] = traceId;
        return this;
    }
    public set traceId(traceId: string  | undefined) {
        this['trace_id'] = traceId;
    }
    public get traceId(): string | undefined {
        return this['trace_id'];
    }
    public withStatusCode(statusCode: string): ListOpsTraceRequestBody {
        this['status_code'] = statusCode;
        return this;
    }
    public set statusCode(statusCode: string  | undefined) {
        this['status_code'] = statusCode;
    }
    public get statusCode(): string | undefined {
        return this['status_code'];
    }
    public withSessionId(sessionId: string): ListOpsTraceRequestBody {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withSpanType(spanType: string): ListOpsTraceRequestBody {
        this['span_type'] = spanType;
        return this;
    }
    public set spanType(spanType: string  | undefined) {
        this['span_type'] = spanType;
    }
    public get spanType(): string | undefined {
        return this['span_type'];
    }
    public withInput(input: string): ListOpsTraceRequestBody {
        this['input'] = input;
        return this;
    }
    public withOutput(output: string): ListOpsTraceRequestBody {
        this['output'] = output;
        return this;
    }
    public withLike(like: number): ListOpsTraceRequestBody {
        this['like'] = like;
        return this;
    }
    public withLabel(label: { [key: string]: string; }): ListOpsTraceRequestBody {
        this['label'] = label;
        return this;
    }
    public withPageNo(pageNo: number): ListOpsTraceRequestBody {
        this['page_no'] = pageNo;
        return this;
    }
    public set pageNo(pageNo: number  | undefined) {
        this['page_no'] = pageNo;
    }
    public get pageNo(): number | undefined {
        return this['page_no'];
    }
    public withPageSize(pageSize: number): ListOpsTraceRequestBody {
        this['page_size'] = pageSize;
        return this;
    }
    public set pageSize(pageSize: number  | undefined) {
        this['page_size'] = pageSize;
    }
    public get pageSize(): number | undefined {
        return this['page_size'];
    }
    public withFilterSign(filterSign: string): ListOpsTraceRequestBody {
        this['filter_sign'] = filterSign;
        return this;
    }
    public set filterSign(filterSign: string  | undefined) {
        this['filter_sign'] = filterSign;
    }
    public get filterSign(): string | undefined {
        return this['filter_sign'];
    }
    public withLabelFilter(labelFilter: Array<FilterParam>): ListOpsTraceRequestBody {
        this['label_filter'] = labelFilter;
        return this;
    }
    public set labelFilter(labelFilter: Array<FilterParam>  | undefined) {
        this['label_filter'] = labelFilter;
    }
    public get labelFilter(): Array<FilterParam> | undefined {
        return this['label_filter'];
    }
    public withFilter(filter: Array<ListFilterParam>): ListOpsTraceRequestBody {
        this['filter'] = filter;
        return this;
    }
}