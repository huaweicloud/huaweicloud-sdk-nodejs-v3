import { ManagedAgentCountFilterTagsRequestBody } from './ManagedAgentCountFilterTagsRequestBody';
import { ManagedAgentMatchForTMS } from './ManagedAgentMatchForTMS';
import { ManagedAgentTagValuesForTMS } from './ManagedAgentTagValuesForTMS';


export class ShowCoreManagedAgentNumsByTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<ManagedAgentTagValuesForTMS>;
    public matches?: Array<ManagedAgentMatchForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): ShowCoreManagedAgentNumsByTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<ManagedAgentTagValuesForTMS>): ShowCoreManagedAgentNumsByTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<ManagedAgentMatchForTMS>): ShowCoreManagedAgentNumsByTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}