import { BatchDeleteRuntimeTagsRequestBody } from './BatchDeleteRuntimeTagsRequestBody';
import { CoreRunTagForPostTMS } from './CoreRunTagForPostTMS';


export class BatchDeleteRuntimeEndpointTagsRequestBody {
    public tags?: Array<CoreRunTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreRunTagForPostTMS>): BatchDeleteRuntimeEndpointTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}