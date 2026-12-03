import { ListOpsEvaluatorFilterOptionsResponseBodyFilterOptions } from './ListOpsEvaluatorFilterOptionsResponseBodyFilterOptions';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsEvaluatorFilterOptionsResponse extends SdkResponse {
    private 'filter_options'?: ListOpsEvaluatorFilterOptionsResponseBodyFilterOptions;
    public constructor() { 
        super();
    }
    public withFilterOptions(filterOptions: ListOpsEvaluatorFilterOptionsResponseBodyFilterOptions): ListOpsEvaluatorFilterOptionsResponse {
        this['filter_options'] = filterOptions;
        return this;
    }
    public set filterOptions(filterOptions: ListOpsEvaluatorFilterOptionsResponseBodyFilterOptions  | undefined) {
        this['filter_options'] = filterOptions;
    }
    public get filterOptions(): ListOpsEvaluatorFilterOptionsResponseBodyFilterOptions | undefined {
        return this['filter_options'];
    }
}