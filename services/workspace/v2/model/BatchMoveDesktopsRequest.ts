import { BatchMoveDesktopsReq } from './BatchMoveDesktopsReq';


export class BatchMoveDesktopsRequest {
    public body?: BatchMoveDesktopsReq;
    public constructor() { 
    }
    public withBody(body: BatchMoveDesktopsReq): BatchMoveDesktopsRequest {
        this['body'] = body;
        return this;
    }
}