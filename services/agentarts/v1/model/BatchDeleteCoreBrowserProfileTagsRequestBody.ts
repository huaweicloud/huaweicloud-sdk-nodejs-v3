import { CoreToolsTagForDeleteTMS } from './CoreToolsTagForDeleteTMS';


export class BatchDeleteCoreBrowserProfileTagsRequestBody {
    public tags?: Array<CoreToolsTagForDeleteTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreToolsTagForDeleteTMS>): BatchDeleteCoreBrowserProfileTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}