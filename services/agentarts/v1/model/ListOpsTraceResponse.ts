import { SpanInfo } from './SpanInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsTraceResponse extends SdkResponse {
    public total?: number;
    private 'span_list'?: Array<SpanInfo>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListOpsTraceResponse {
        this['total'] = total;
        return this;
    }
    public withSpanList(spanList: Array<SpanInfo>): ListOpsTraceResponse {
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