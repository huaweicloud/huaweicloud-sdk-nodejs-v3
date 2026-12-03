import { CoreSpaceTagForPostTMS } from './CoreSpaceTagForPostTMS';


export class BatchCreateCoreSpaceTagsRequestBody {
    public tags?: Array<CoreSpaceTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreSpaceTagForPostTMS>): BatchCreateCoreSpaceTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}