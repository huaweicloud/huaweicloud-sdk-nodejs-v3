import { EnvironmentMatchForTMS } from './EnvironmentMatchForTMS';
import { EnvironmentTagValuesForTMS } from './EnvironmentTagValuesForTMS';


export class EnvironmentFilterTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<EnvironmentTagValuesForTMS>;
    public matches?: Array<EnvironmentMatchForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): EnvironmentFilterTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<EnvironmentTagValuesForTMS>): EnvironmentFilterTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<EnvironmentMatchForTMS>): EnvironmentFilterTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}