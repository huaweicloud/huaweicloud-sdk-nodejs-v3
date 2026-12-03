import { OpsModifyTags } from './OpsModifyTags';
import { OpsTasksTagForPostTMS } from './OpsTasksTagForPostTMS';


export class BatchDeleteOpsAnalysisTaskTagsRequestBody {
    public tags?: Array<OpsTasksTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<OpsTasksTagForPostTMS>): BatchDeleteOpsAnalysisTaskTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}