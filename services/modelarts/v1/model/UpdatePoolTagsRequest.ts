import { UpdateResourceTagsRequest } from './UpdateResourceTagsRequest';


export class UpdatePoolTagsRequest {
    private 'pool_name'?: string;
    public body?: UpdateResourceTagsRequest;
    public constructor(poolName?: string) { 
        this['pool_name'] = poolName;
    }
    public withPoolName(poolName: string): UpdatePoolTagsRequest {
        this['pool_name'] = poolName;
        return this;
    }
    public set poolName(poolName: string  | undefined) {
        this['pool_name'] = poolName;
    }
    public get poolName(): string | undefined {
        return this['pool_name'];
    }
    public withBody(body: UpdateResourceTagsRequest): UpdatePoolTagsRequest {
        this['body'] = body;
        return this;
    }
}