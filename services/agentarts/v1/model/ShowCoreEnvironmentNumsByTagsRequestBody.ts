import { ManagedAgentFilterTagsRequestBody } from './ManagedAgentFilterTagsRequestBody';
import { ManagedAgentTagForTMS } from './ManagedAgentTagForTMS';
import { ManagedAgentTagValuesForTMS } from './ManagedAgentTagValuesForTMS';


export class ShowCoreEnvironmentNumsByTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<ManagedAgentTagValuesForTMS>;
    public matches?: Array<ManagedAgentTagForTMS>;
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
    public withTags(tags: Array<ManagedAgentTagValuesForTMS>): ShowCoreEnvironmentNumsByTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<ManagedAgentTagForTMS>): ShowCoreEnvironmentNumsByTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}