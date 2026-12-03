import { SpanInfo } from './SpanInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsTraceResponse extends SdkResponse {
    public total?: number;
    private 'span_list'?: Array<SpanInfo>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ShowOpsTraceResponse {
        this['total'] = total;
        return this;
    }
    public withSpanList(spanList: Array<SpanInfo>): ShowOpsTraceResponse {
        this['span_list'] = spanList;
        return this;
    }
    public set spanList(spanList: Array<SpanInfo>  | undefined) {
        this['span_list'] = spanList;
    }
    public get spanList(): Array<SpanInfo> | undefined {
        return this['span_list'];
    }
}