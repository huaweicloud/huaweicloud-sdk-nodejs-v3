import { OpsListResourceByTags } from './OpsListResourceByTags';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';
import { OpsTasksTagValuesForTMS } from './OpsTasksTagValuesForTMS';


export class ListOpsModelTuningTasksByTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<OpsTasksTagValuesForTMS>;
    public matches?: Array<OpsTasksTagForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): ListOpsModelTuningTasksByTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<OpsTasksTagValuesForTMS>): ListOpsModelTuningTasksByTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<OpsTasksTagForTMS>): ListOpsModelTuningTasksByTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}