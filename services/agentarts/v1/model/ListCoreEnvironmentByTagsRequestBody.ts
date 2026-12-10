import { EnvironmentFilterTagsRequestBody } from './EnvironmentFilterTagsRequestBody';
import { EnvironmentMatchForTMS } from './EnvironmentMatchForTMS';
import { EnvironmentTagValuesForTMS } from './EnvironmentTagValuesForTMS';


export class ListCoreEnvironmentByTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<EnvironmentTagValuesForTMS>;
    public matches?: Array<EnvironmentMatchForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): ListCoreEnvironmentByTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<EnvironmentTagValuesForTMS>): ListCoreEnvironmentByTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<EnvironmentMatchForTMS>): ListCoreEnvironmentByTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}