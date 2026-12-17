import { BatchDeleteAdvancedAlarmConfigRequestBody } from './BatchDeleteAdvancedAlarmConfigRequestBody';


export class BatchDeleteAdvancedAlarmConfigRequest {
    public body?: BatchDeleteAdvancedAlarmConfigRequestBody;
    public constructor() { 
    }
    public withBody(body: BatchDeleteAdvancedAlarmConfigRequestBody): BatchDeleteAdvancedAlarmConfigRequest {
        this['body'] = body;
        return this;
    }
}