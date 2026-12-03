import { CoreToolsTagForDeleteTMS } from './CoreToolsTagForDeleteTMS';


export class BatchDeleteCoreCodeInterpreterTagsRequestBody {
    public tags?: Array<CoreToolsTagForDeleteTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreToolsTagForDeleteTMS>): BatchDeleteCoreCodeInterpreterTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}