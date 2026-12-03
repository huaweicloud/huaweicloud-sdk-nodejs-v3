import { AgentInfo } from './AgentInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsAgentObservationResponse extends SdkResponse {
    private 'app_info_list'?: Array<AgentInfo>;
    private 'total_count'?: number;
    public constructor() { 
        super();
    }
    public withAppInfoList(appInfoList: Array<AgentInfo>): ListOpsAgentObservationResponse {
        this['app_info_list'] = appInfoList;
        return this;
    }
    public set appInfoList(appInfoList: Array<AgentInfo>  | undefined) {
        this['app_info_list'] = appInfoList;
    }
    public get appInfoList(): Array<AgentInfo> | undefined {
        return this['app_info_list'];
    }
    public withTotalCount(totalCount: number): ListOpsAgentObservationResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
}