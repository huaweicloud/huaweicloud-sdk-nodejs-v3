import { CoreGatewayTagForRequest } from './CoreGatewayTagForRequest';


export class UpdateModelProxyRequestBody {
    public tags?: Array<CoreGatewayTagForRequest>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreGatewayTagForRequest>): UpdateModelProxyRequestBody {
        this['tags'] = tags;
        return this;
    }
}