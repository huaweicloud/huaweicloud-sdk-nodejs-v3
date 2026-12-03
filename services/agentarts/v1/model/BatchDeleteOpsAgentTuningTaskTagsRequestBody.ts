import { OpsModifyTags } from './OpsModifyTags';
import { OpsTasksTagForPostTMS } from './OpsTasksTagForPostTMS';


export class BatchDeleteOpsAgentTuningTaskTagsRequestBody {
    public tags?: Array<OpsTasksTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<OpsTasksTagForPostTMS>): BatchDeleteOpsAgentTuningTaskTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}