import { CreateAdvancedAlarmConfigRequestBody } from './CreateAdvancedAlarmConfigRequestBody';


export class CreateAdvancedAlarmConfigRequest {
    public body?: CreateAdvancedAlarmConfigRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateAdvancedAlarmConfigRequestBody): CreateAdvancedAlarmConfigRequest {
        this['body'] = body;
        return this;
    }
}