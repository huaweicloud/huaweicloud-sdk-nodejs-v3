import { OpsModifyTags } from './OpsModifyTags';
import { OpsTasksTagForPostTMS } from './OpsTasksTagForPostTMS';


export class BatchCreateOpsAnalysisTaskTagsRequestBody {
    public tags?: Array<OpsTasksTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<OpsTasksTagForPostTMS>): BatchCreateOpsAnalysisTaskTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}