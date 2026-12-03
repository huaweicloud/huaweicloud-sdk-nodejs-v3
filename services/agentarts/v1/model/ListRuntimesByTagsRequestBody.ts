import { CoreRunTagForTMS } from './CoreRunTagForTMS';
import { CoreRunTagValuesForTMS } from './CoreRunTagValuesForTMS';


export class ListRuntimesByTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<CoreRunTagValuesForTMS>;
    public matches?: Array<CoreRunTagForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): ListRuntimesByTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<CoreRunTagValuesForTMS>): ListRuntimesByTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<CoreRunTagForTMS>): ListRuntimesByTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}