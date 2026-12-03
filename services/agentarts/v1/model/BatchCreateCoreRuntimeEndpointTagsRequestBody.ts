import { CoreRunTagForPostTMS } from './CoreRunTagForPostTMS';


export class BatchCreateCoreRuntimeEndpointTagsRequestBody {
    public tags?: Array<CoreRunTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreRunTagForPostTMS>): BatchCreateCoreRuntimeEndpointTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}