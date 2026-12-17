import { CentralNetworkQuota } from './CentralNetworkQuota';
import { ListResponseBody } from './ListResponseBody';
import { PageInfo } from './PageInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCentralNetworkQuotasResponse extends SdkResponse {
    private 'request_id'?: string;
    private 'page_info'?: PageInfo;
    public quotas?: Array<CentralNetworkQuota>;
    public constructor(requestId?: string, quotas?: Array<CentralNetworkQuota>) { 
        super();
        this['request_id'] = requestId;
        this['quotas'] = quotas;
    }
    public withRequestId(requestId: string): ListCentralNetworkQuotasResponse {
        this['request_id'] = requestId;
        return this;
    }
    public set requestId(requestId: string  | undefined) {
        this['request_id'] = requestId;
    }
    public get requestId(): string | undefined {
        return this['request_id'];
    }
    public withPageInfo(pageInfo: PageInfo): ListCentralNetworkQuotasResponse {
        this['page_info'] = pageInfo;
        return this;
    }
    public set pageInfo(pageInfo: PageInfo  | undefined) {
        this['page_info'] = pageInfo;
    }
    public get pageInfo(): PageInfo | undefined {
        return this['page_info'];
    }
    public withQuotas(quotas: Array<CentralNetworkQuota>): ListCentralNetworkQuotasResponse {
        this['quotas'] = quotas;
        return this;
    }
}