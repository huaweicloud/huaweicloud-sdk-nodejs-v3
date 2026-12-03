import { BatchCreateCoreGatewayTagsRequestBody } from './BatchCreateCoreGatewayTagsRequestBody';
import { CoreGatewaysTagForPostTMS } from './CoreGatewaysTagForPostTMS';


export class BatchCreateCustomModelProviderTagsRequestBody {
    public tags?: Array<CoreGatewaysTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreGatewaysTagForPostTMS>): BatchCreateCustomModelProviderTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}