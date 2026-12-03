import { CoreToolsTagForTMS } from './CoreToolsTagForTMS';
import { CoreToolsTagValuesForTMS } from './CoreToolsTagValuesForTMS';


export class ListCoreCodeInterpretersByTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<CoreToolsTagValuesForTMS>;
    public matches?: Array<CoreToolsTagForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): ListCoreCodeInterpretersByTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<CoreToolsTagValuesForTMS>): ListCoreCodeInterpretersByTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<CoreToolsTagForTMS>): ListCoreCodeInterpretersByTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}