import { BatchDeleteAdvancedAlarmConfigRequestBody } from './BatchDeleteAdvancedAlarmConfigRequestBody';


export class BatchDeleteCnadAdvancedAlarmConfigRequest {
    public body?: BatchDeleteAdvancedAlarmConfigRequestBody;
    public constructor() { 
    }
    public withBody(body: BatchDeleteAdvancedAlarmConfigRequestBody): BatchDeleteCnadAdvancedAlarmConfigRequest {
        this['body'] = body;
        return this;
    }
}