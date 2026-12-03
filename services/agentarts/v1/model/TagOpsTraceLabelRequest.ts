import { TagOpsTraceLabelRequestBody } from './TagOpsTraceLabelRequestBody';


export class TagOpsTraceLabelRequest {
    private 'trace_id'?: string;
    public body?: TagOpsTraceLabelRequestBody;
    public constructor(traceId?: string) { 
        this['trace_id'] = traceId;
    }
    public withTraceId(traceId: string): TagOpsTraceLabelRequest {
        this['trace_id'] = traceId;
        return this;
    }
    public set traceId(traceId: string  | undefined) {
        this['trace_id'] = traceId;
    }
    public get traceId(): string | undefined {
        return this['trace_id'];
    }
    public withBody(body: TagOpsTraceLabelRequestBody): TagOpsTraceLabelRequest {
        this['body'] = body;
        return this;
    }
}