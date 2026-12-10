import { ShowQuotasResponseBodyQuotas } from './ShowQuotasResponseBodyQuotas';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowQuotasResponse extends SdkResponse {
    private 'request_id'?: string;
    public quotas?: ShowQuotasResponseBodyQuotas;
    public constructor() { 
        super();
    }
    public withRequestId(requestId: string): ShowQuotasResponse {
        this['request_id'] = requestId;
        return this;
    }
    public set requestId(requestId: string  | undefined) {
        this['request_id'] = requestId;
    }
    public get requestId(): string | undefined {
        return this['request_id'];
    }
    public withQuotas(quotas: ShowQuotasResponseBodyQuotas): ShowQuotasResponse {
        this['quotas'] = quotas;
        return this;
    }
}