import { DeleteUpgradeRecordDetailsReq } from './DeleteUpgradeRecordDetailsReq';


export class DeleteUpgradeRecordDetailsRequest {
    public body?: DeleteUpgradeRecordDetailsReq;
    public constructor() { 
    }
    public withBody(body: DeleteUpgradeRecordDetailsReq): DeleteUpgradeRecordDetailsRequest {
        this['body'] = body;
        return this;
    }
}