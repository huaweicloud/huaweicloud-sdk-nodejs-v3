import { FrontLine } from './FrontLine';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsAgentMetricTrendResponse extends SdkResponse {
    private 'line_list'?: Array<FrontLine>;
    public step?: string;
    public constructor() { 
        super();
    }
    public withLineList(lineList: Array<FrontLine>): ShowOpsAgentMetricTrendResponse {
        this['line_list'] = lineList;
        return this;
    }
    public set lineList(lineList: Array<FrontLine>  | undefined) {
        this['line_list'] = lineList;
    }
    public get lineList(): Array<FrontLine> | undefined {
        return this['line_list'];
    }
    public withStep(step: string): ShowOpsAgentMetricTrendResponse {
        this['step'] = step;
        return this;
    }
}