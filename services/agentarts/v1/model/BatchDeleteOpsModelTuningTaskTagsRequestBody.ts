import { OpsModifyTags } from './OpsModifyTags';
import { OpsTasksTagForPostTMS } from './OpsTasksTagForPostTMS';


export class BatchDeleteOpsModelTuningTaskTagsRequestBody {
    public tags?: Array<OpsTasksTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<OpsTasksTagForPostTMS>): BatchDeleteOpsModelTuningTaskTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}