import { BatchUpdateSidReq } from './BatchUpdateSidReq';


export class BatchUpdateSidRequest {
    public body?: BatchUpdateSidReq;
    public constructor() { 
    }
    public withBody(body: BatchUpdateSidReq): BatchUpdateSidRequest {
        this['body'] = body;
        return this;
    }
}