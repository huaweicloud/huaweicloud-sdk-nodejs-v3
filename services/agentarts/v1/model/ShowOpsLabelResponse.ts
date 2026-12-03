import { OpsLabelItem } from './OpsLabelItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsLabelResponse extends SdkResponse {
    private 'total_count'?: number;
    public labels?: Array<OpsLabelItem>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ShowOpsLabelResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withLabels(labels: Array<OpsLabelItem>): ShowOpsLabelResponse {
        this['labels'] = labels;
        return this;
    }
}