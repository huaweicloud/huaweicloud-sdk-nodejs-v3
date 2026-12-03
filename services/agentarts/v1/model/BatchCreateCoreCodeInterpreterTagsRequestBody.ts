import { CoreToolsTagForPostTMS } from './CoreToolsTagForPostTMS';


export class BatchCreateCoreCodeInterpreterTagsRequestBody {
    public tags?: Array<CoreToolsTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreToolsTagForPostTMS>): BatchCreateCoreCodeInterpreterTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}