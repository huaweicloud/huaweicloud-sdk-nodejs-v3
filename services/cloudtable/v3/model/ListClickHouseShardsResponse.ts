import { ClickHouseNodeInfoBody } from './ClickHouseNodeInfoBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListClickHouseShardsResponse extends SdkResponse {
    private 'node_info'?: Array<ClickHouseNodeInfoBody>;
    private 'X-Request-Id'?: string;
    public constructor() { 
        super();
    }
    public withNodeInfo(nodeInfo: Array<ClickHouseNodeInfoBody>): ListClickHouseShardsResponse {
        this['node_info'] = nodeInfo;
        return this;
    }
    public set nodeInfo(nodeInfo: Array<ClickHouseNodeInfoBody>  | undefined) {
        this['node_info'] = nodeInfo;
    }
    public get nodeInfo(): Array<ClickHouseNodeInfoBody> | undefined {
        return this['node_info'];
    }
    public withXRequestId(xRequestId: string): ListClickHouseShardsResponse {
        this['X-Request-Id'] = xRequestId;
        return this;
    }
    public set xRequestId(xRequestId: string  | undefined) {
        this['X-Request-Id'] = xRequestId;
    }
    public get xRequestId(): string | undefined {
        return this['X-Request-Id'];
    }
}