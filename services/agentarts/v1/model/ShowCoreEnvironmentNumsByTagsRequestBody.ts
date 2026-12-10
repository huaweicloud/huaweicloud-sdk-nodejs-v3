import { EnvironmentCountFilterTagsRequestBody } from './EnvironmentCountFilterTagsRequestBody';
import { EnvironmentMatchForTMS } from './EnvironmentMatchForTMS';
import { EnvironmentTagValuesForTMS } from './EnvironmentTagValuesForTMS';


export class ShowCoreEnvironmentNumsByTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<EnvironmentTagValuesForTMS>;
    public matches?: Array<EnvironmentMatchForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): ShowCoreEnvironmentNumsByTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<EnvironmentTagValuesForTMS>): ShowCoreEnvironmentNumsByTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<EnvironmentMatchForTMS>): ShowCoreEnvironmentNumsByTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}