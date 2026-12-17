import { NetworkTopologyNode } from './NetworkTopologyNode';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowPoolNetworkTopologyResponse extends SdkResponse {
    public body?: Array<NetworkTopologyNode>;
    public constructor() { 
        super();
    }
    public withBody(body: Array<NetworkTopologyNode>): ShowPoolNetworkTopologyResponse {
        this['body'] = body;
        return this;
    }
}