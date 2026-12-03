import { BatchDeleteCoreGatewayTagsRequestBody } from './BatchDeleteCoreGatewayTagsRequestBody';
import { CoreGatewaysTagForPostTMS } from './CoreGatewaysTagForPostTMS';


export class BatchDeleteCustomModelProviderTagsRequestBody {
    public tags?: Array<CoreGatewaysTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreGatewaysTagForPostTMS>): BatchDeleteCustomModelProviderTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}