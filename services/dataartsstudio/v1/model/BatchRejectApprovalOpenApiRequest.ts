import { BatchRejectOrdersBody } from './BatchRejectOrdersBody';


export class BatchRejectApprovalOpenApiRequest {
    public instance?: string;
    public body?: BatchRejectOrdersBody;
    public constructor(instance?: string) { 
        this['instance'] = instance;
    }
    public withInstance(instance: string): BatchRejectApprovalOpenApiRequest {
        this['instance'] = instance;
        return this;
    }
    public withBody(body: BatchRejectOrdersBody): BatchRejectApprovalOpenApiRequest {
        this['body'] = body;
        return this;
    }
}