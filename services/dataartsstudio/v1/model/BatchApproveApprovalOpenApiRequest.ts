import { BatchApproveOrdersBody } from './BatchApproveOrdersBody';


export class BatchApproveApprovalOpenApiRequest {
    public instance?: string;
    public body?: BatchApproveOrdersBody;
    public constructor(instance?: string) { 
        this['instance'] = instance;
    }
    public withInstance(instance: string): BatchApproveApprovalOpenApiRequest {
        this['instance'] = instance;
        return this;
    }
    public withBody(body: BatchApproveOrdersBody): BatchApproveApprovalOpenApiRequest {
        this['body'] = body;
        return this;
    }
}