import { UpdateAdvancedAlarmConfigRequestBody } from './UpdateAdvancedAlarmConfigRequestBody';


export class UpdateCnadAdvancedAlarmConfigRequest {
    private 'alarm_id'?: string;
    public body?: UpdateAdvancedAlarmConfigRequestBody;
    public constructor(alarmId?: string) { 
        this['alarm_id'] = alarmId;
    }
    public withAlarmId(alarmId: string): UpdateCnadAdvancedAlarmConfigRequest {
        this['alarm_id'] = alarmId;
        return this;
    }
    public set alarmId(alarmId: string  | undefined) {
        this['alarm_id'] = alarmId;
    }
    public get alarmId(): string | undefined {
        return this['alarm_id'];
    }
    public withBody(body: UpdateAdvancedAlarmConfigRequestBody): UpdateCnadAdvancedAlarmConfigRequest {
        this['body'] = body;
        return this;
    }
}