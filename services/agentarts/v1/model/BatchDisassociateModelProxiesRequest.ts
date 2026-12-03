import { BatchDisassociateModelProxiesRequestBody } from './BatchDisassociateModelProxiesRequestBody';


export class BatchDisassociateModelProxiesRequest {
    public body?: BatchDisassociateModelProxiesRequestBody;
    public constructor() { 
    }
    public withBody(body: BatchDisassociateModelProxiesRequestBody): BatchDisassociateModelProxiesRequest {
        this['body'] = body;
        return this;
    }
}