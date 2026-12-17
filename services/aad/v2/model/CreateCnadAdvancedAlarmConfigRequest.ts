import { CreateAdvancedAlarmConfigRequestBody } from './CreateAdvancedAlarmConfigRequestBody';


export class CreateCnadAdvancedAlarmConfigRequest {
    public body?: CreateAdvancedAlarmConfigRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateAdvancedAlarmConfigRequestBody): CreateCnadAdvancedAlarmConfigRequest {
        this['body'] = body;
        return this;
    }
}