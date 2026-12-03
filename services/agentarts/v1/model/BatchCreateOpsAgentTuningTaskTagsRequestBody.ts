import { OpsModifyTags } from './OpsModifyTags';
import { OpsTasksTagForPostTMS } from './OpsTasksTagForPostTMS';


export class BatchCreateOpsAgentTuningTaskTagsRequestBody {
    public tags?: Array<OpsTasksTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<OpsTasksTagForPostTMS>): BatchCreateOpsAgentTuningTaskTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}