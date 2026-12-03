import { CoreToolsTagForPostTMS } from './CoreToolsTagForPostTMS';


export class BatchCreateCoreBrowserProfileTagsRequestBody {
    public tags?: Array<CoreToolsTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreToolsTagForPostTMS>): BatchCreateCoreBrowserProfileTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}