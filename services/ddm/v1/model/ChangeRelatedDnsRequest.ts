import { ChangeRelatedDnsReq } from './ChangeRelatedDnsReq';


export class ChangeRelatedDnsRequest {
    private 'instance_id'?: string;
    public body?: ChangeRelatedDnsReq;
    public constructor(instanceId?: string) { 
        this['instance_id'] = instanceId;
    }
    public withInstanceId(instanceId: string): ChangeRelatedDnsRequest {
        this['instance_id'] = instanceId;
        return this;
    }
    public set instanceId(instanceId: string  | undefined) {
        this['instance_id'] = instanceId;
    }
    public get instanceId(): string | undefined {
        return this['instance_id'];
    }
    public withBody(body: ChangeRelatedDnsReq): ChangeRelatedDnsRequest {
        this['body'] = body;
        return this;
    }
}