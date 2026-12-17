import { UpdateNotificationPolicyConfigRequestBody } from './UpdateNotificationPolicyConfigRequestBody';


export class UpdateNotificationPolicyConfigRequest {
    public body?: UpdateNotificationPolicyConfigRequestBody;
    public constructor() { 
    }
    public withBody(body: UpdateNotificationPolicyConfigRequestBody): UpdateNotificationPolicyConfigRequest {
        this['body'] = body;
        return this;
    }
}