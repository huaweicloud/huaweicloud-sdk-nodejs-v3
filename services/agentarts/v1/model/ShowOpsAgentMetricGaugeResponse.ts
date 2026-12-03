
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsAgentMetricGaugeResponse extends SdkResponse {
    private 'original_value'?: string;
    private 'day_compare_data'?: string;
    public constructor() { 
        super();
    }
    public withOriginalValue(originalValue: string): ShowOpsAgentMetricGaugeResponse {
        this['original_value'] = originalValue;
        return this;
    }
    public set originalValue(originalValue: string  | undefined) {
        this['original_value'] = originalValue;
    }
    public get originalValue(): string | undefined {
        return this['original_value'];
    }
    public withDayCompareData(dayCompareData: string): ShowOpsAgentMetricGaugeResponse {
        this['day_compare_data'] = dayCompareData;
        return this;
    }
    public set dayCompareData(dayCompareData: string  | undefined) {
        this['day_compare_data'] = dayCompareData;
    }
    public get dayCompareData(): string | undefined {
        return this['day_compare_data'];
    }
}