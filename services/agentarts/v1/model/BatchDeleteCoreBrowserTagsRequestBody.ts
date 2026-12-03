import { CoreToolsTagForDeleteTMS } from './CoreToolsTagForDeleteTMS';


export class BatchDeleteCoreBrowserTagsRequestBody {
    public tags?: Array<CoreToolsTagForDeleteTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<CoreToolsTagForDeleteTMS>): BatchDeleteCoreBrowserTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}