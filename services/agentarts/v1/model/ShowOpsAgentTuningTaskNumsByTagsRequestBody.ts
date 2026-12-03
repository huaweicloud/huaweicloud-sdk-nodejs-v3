import { OpsListResourceByTags } from './OpsListResourceByTags';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';
import { OpsTasksTagValuesForTMS } from './OpsTasksTagValuesForTMS';


export class ShowOpsAgentTuningTaskNumsByTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<OpsTasksTagValuesForTMS>;
    public matches?: Array<OpsTasksTagForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): ShowOpsAgentTuningTaskNumsByTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<OpsTasksTagValuesForTMS>): ShowOpsAgentTuningTaskNumsByTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<OpsTasksTagForTMS>): ShowOpsAgentTuningTaskNumsByTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}