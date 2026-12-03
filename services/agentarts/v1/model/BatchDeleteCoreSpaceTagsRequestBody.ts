import { CoreSpaceTagForPostTMS } from './CoreSpaceTagForPostTMS';


export class BatchDeleteCoreSpaceTagsRequestBody {
    public tags?: Array<CoreSpaceTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreSpaceTagForPostTMS>): BatchDeleteCoreSpaceTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}