import { CoreRunTagForPostTMS } from './CoreRunTagForPostTMS';


export class BatchDeleteRuntimeTagsRequestBody {
    public tags?: Array<CoreRunTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreRunTagForPostTMS>): BatchDeleteRuntimeTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}