import { ComponentExtendInfo } from './ComponentExtendInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsAgentMetricLabelValuesResponse extends SdkResponse {
    private 'data_list'?: Array<string>;
    private 'data_extend_list'?: Array<ComponentExtendInfo>;
    public constructor() { 
        super();
    }
    public withDataList(dataList: Array<string>): ListOpsAgentMetricLabelValuesResponse {
        this['data_list'] = dataList;
        return this;
    }
    public set dataList(dataList: Array<string>  | undefined) {
        this['data_list'] = dataList;
    }
    public get dataList(): Array<string> | undefined {
        return this['data_list'];
    }
    public withDataExtendList(dataExtendList: Array<ComponentExtendInfo>): ListOpsAgentMetricLabelValuesResponse {
        this['data_extend_list'] = dataExtendList;
        return this;
    }
    public set dataExtendList(dataExtendList: Array<ComponentExtendInfo>  | undefined) {
        this['data_extend_list'] = dataExtendList;
    }
    public get dataExtendList(): Array<ComponentExtendInfo> | undefined {
        return this['data_extend_list'];
    }
}