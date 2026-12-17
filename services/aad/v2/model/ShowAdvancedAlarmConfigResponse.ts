import { AlarmConfigItem } from './AlarmConfigItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowAdvancedAlarmConfigResponse extends SdkResponse {
    public total?: number;
    public items?: Array<AlarmConfigItem>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ShowAdvancedAlarmConfigResponse {
        this['total'] = total;
        return this;
    }
    public withItems(items: Array<AlarmConfigItem>): ShowAdvancedAlarmConfigResponse {
        this['items'] = items;
        return this;
    }
}