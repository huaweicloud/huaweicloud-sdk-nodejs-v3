
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchDeleteCnadAdvancedAlarmConfigResponse extends SdkResponse {
    private 'succeed_alarm_ids'?: Array<string>;
    public constructor() { 
        super();
    }
    public withSucceedAlarmIds(succeedAlarmIds: Array<string>): BatchDeleteCnadAdvancedAlarmConfigResponse {
        this['succeed_alarm_ids'] = succeedAlarmIds;
        return this;
    }
    public set succeedAlarmIds(succeedAlarmIds: Array<string>  | undefined) {
        this['succeed_alarm_ids'] = succeedAlarmIds;
    }
    public get succeedAlarmIds(): Array<string> | undefined {
        return this['succeed_alarm_ids'];
    }
}