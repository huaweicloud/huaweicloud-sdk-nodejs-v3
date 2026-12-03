import { CoreSpaceTagForTMS } from './CoreSpaceTagForTMS';
import { CoreSpaceTagValuesForTMS } from './CoreSpaceTagValuesForTMS';
import { ListCoreSpacesByTagsRequestBody } from './ListCoreSpacesByTagsRequestBody';


export class ShowCoreSpaceNumsByTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<CoreSpaceTagValuesForTMS>;
    public matches?: Array<CoreSpaceTagForTMS>;
    private 'tags_any'?: Array<CoreSpaceTagValuesForTMS>;
    private 'not_tags'?: Array<CoreSpaceTagValuesForTMS>;
    private 'not_tags_any'?: Array<CoreSpaceTagValuesForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): ShowCoreSpaceNumsByTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<CoreSpaceTagValuesForTMS>): ShowCoreSpaceNumsByTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<CoreSpaceTagForTMS>): ShowCoreSpaceNumsByTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
    public withTagsAny(tagsAny: Array<CoreSpaceTagValuesForTMS>): ShowCoreSpaceNumsByTagsRequestBody {
        this['tags_any'] = tagsAny;
        return this;
    }
    public set tagsAny(tagsAny: Array<CoreSpaceTagValuesForTMS>  | undefined) {
        this['tags_any'] = tagsAny;
    }
    public get tagsAny(): Array<CoreSpaceTagValuesForTMS> | undefined {
        return this['tags_any'];
    }
    public withNotTags(notTags: Array<CoreSpaceTagValuesForTMS>): ShowCoreSpaceNumsByTagsRequestBody {
        this['not_tags'] = notTags;
        return this;
    }
    public set notTags(notTags: Array<CoreSpaceTagValuesForTMS>  | undefined) {
        this['not_tags'] = notTags;
    }
    public get notTags(): Array<CoreSpaceTagValuesForTMS> | undefined {
        return this['not_tags'];
    }
    public withNotTagsAny(notTagsAny: Array<CoreSpaceTagValuesForTMS>): ShowCoreSpaceNumsByTagsRequestBody {
        this['not_tags_any'] = notTagsAny;
        return this;
    }
    public set notTagsAny(notTagsAny: Array<CoreSpaceTagValuesForTMS>  | undefined) {
        this['not_tags_any'] = notTagsAny;
    }
    public get notTagsAny(): Array<CoreSpaceTagValuesForTMS> | undefined {
        return this['not_tags_any'];
    }
}