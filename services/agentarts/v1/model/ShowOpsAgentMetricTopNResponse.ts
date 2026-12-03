import { RowList } from './RowList';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsAgentMetricTopNResponse extends SdkResponse {
    private 'row_list'?: Array<RowList>;
    public constructor() { 
        super();
    }
    public withRowList(rowList: Array<RowList>): ShowOpsAgentMetricTopNResponse {
        this['row_list'] = rowList;
        return this;
    }
    public set rowList(rowList: Array<RowList>  | undefined) {
        this['row_list'] = rowList;
    }
    public get rowList(): Array<RowList> | undefined {
        return this['row_list'];
    }
}