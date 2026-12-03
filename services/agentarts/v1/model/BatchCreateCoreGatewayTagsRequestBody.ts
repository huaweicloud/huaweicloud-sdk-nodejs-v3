import { CoreGatewaysTagForPostTMS } from './CoreGatewaysTagForPostTMS';


export class BatchCreateCoreGatewayTagsRequestBody {
    public tags?: Array<CoreGatewaysTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreGatewaysTagForPostTMS>): BatchCreateCoreGatewayTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}