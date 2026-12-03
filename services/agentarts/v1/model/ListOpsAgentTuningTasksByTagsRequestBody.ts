import { OpsListResourceByTags } from './OpsListResourceByTags';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';
import { OpsTasksTagValuesForTMS } from './OpsTasksTagValuesForTMS';


export class ListOpsAgentTuningTasksByTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<OpsTasksTagValuesForTMS>;
    public matches?: Array<OpsTasksTagForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): ListOpsAgentTuningTasksByTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<OpsTasksTagValuesForTMS>): ListOpsAgentTuningTasksByTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<OpsTasksTagForTMS>): ListOpsAgentTuningTasksByTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}