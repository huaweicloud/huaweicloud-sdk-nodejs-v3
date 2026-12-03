import { ListOpsTraceRequestBody } from './ListOpsTraceRequestBody';


export class ListOpsTraceRequest {
    public body?: ListOpsTraceRequestBody;
    public constructor() { 
    }
    public withBody(body: ListOpsTraceRequestBody): ListOpsTraceRequest {
        this['body'] = body;
        return this;
    }
}