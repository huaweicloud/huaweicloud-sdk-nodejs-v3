import { CoreGatewayTag } from './CoreGatewayTag';


export class ListCoreGatewayTagsResponseBody {
    public tags?: Array<CoreGatewayTag>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreGatewayTag>): ListCoreGatewayTagsResponseBody {
        this['tags'] = tags;
        return this;
    }
}