import { CoreGatewaysTagForPostTMS } from './CoreGatewaysTagForPostTMS';


export class BatchDeleteCoreGatewayTagsRequestBody {
    public tags?: Array<CoreGatewaysTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreGatewaysTagForPostTMS>): BatchDeleteCoreGatewayTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}