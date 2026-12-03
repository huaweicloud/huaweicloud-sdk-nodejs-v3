import { CoreToolsTagForPostTMS } from './CoreToolsTagForPostTMS';


export class BatchCreateCoreBrowserTagsRequestBody {
    public tags?: Array<CoreToolsTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreToolsTagForPostTMS>): BatchCreateCoreBrowserTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}