import { CoreRunTagForPostTMS } from './CoreRunTagForPostTMS';


export class BatchCreateCoreRuntimeTagsRequestBody {
    public tags?: Array<CoreRunTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreRunTagForPostTMS>): BatchCreateCoreRuntimeTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}