import { CreateCoreSpaceNetworkRequestBody } from './CreateCoreSpaceNetworkRequestBody';


export class UpdateCoreSpaceNetworkRequestBody {
    public body?: CreateCoreSpaceNetworkRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateCoreSpaceNetworkRequestBody): UpdateCoreSpaceNetworkRequestBody {
        this['body'] = body;
        return this;
    }
}