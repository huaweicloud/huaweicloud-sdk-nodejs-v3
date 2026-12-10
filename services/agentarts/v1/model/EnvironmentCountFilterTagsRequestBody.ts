import { EnvironmentMatchForTMS } from './EnvironmentMatchForTMS';
import { EnvironmentTagValuesForTMS } from './EnvironmentTagValuesForTMS';


export class EnvironmentCountFilterTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<EnvironmentTagValuesForTMS>;
    public matches?: Array<EnvironmentMatchForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): EnvironmentCountFilterTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<EnvironmentTagValuesForTMS>): EnvironmentCountFilterTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<EnvironmentMatchForTMS>): EnvironmentCountFilterTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}