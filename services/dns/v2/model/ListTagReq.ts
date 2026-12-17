import { Match } from './Match';
import { TagValuesReq } from './TagValuesReq';


export class ListTagReq {
    public tags?: Array<TagValuesReq>;
    private 'tags_any'?: Array<TagValuesReq>;
    private 'not_tags'?: Array<TagValuesReq>;
    private 'not_tags_any'?: Array<TagValuesReq>;
    public limit?: number;
    public offset?: number;
    public action?: string;
    public matches?: Array<Match>;
    public constructor(action?: string) { 
        this['action'] = action;
    }
    public withTags(tags: Array<TagValuesReq>): ListTagReq {
        this['tags'] = tags;
        return this;
    }
    public withTagsAny(tagsAny: Array<TagValuesReq>): ListTagReq {
        this['tags_any'] = tagsAny;
        return this;
    }
    public set tagsAny(tagsAny: Array<TagValuesReq>  | undefined) {
        this['tags_any'] = tagsAny;
    }
    public get tagsAny(): Array<TagValuesReq> | undefined {
        return this['tags_any'];
    }
    public withNotTags(notTags: Array<TagValuesReq>): ListTagReq {
        this['not_tags'] = notTags;
        return this;
    }
    public set notTags(notTags: Array<TagValuesReq>  | undefined) {
        this['not_tags'] = notTags;
    }
    public get notTags(): Array<TagValuesReq> | undefined {
        return this['not_tags'];
    }
    public withNotTagsAny(notTagsAny: Array<TagValuesReq>): ListTagReq {
        this['not_tags_any'] = notTagsAny;
        return this;
    }
    public set notTagsAny(notTagsAny: Array<TagValuesReq>  | undefined) {
        this['not_tags_any'] = notTagsAny;
    }
    public get notTagsAny(): Array<TagValuesReq> | undefined {
        return this['not_tags_any'];
    }
    public withLimit(limit: number): ListTagReq {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListTagReq {
        this['offset'] = offset;
        return this;
    }
    public withAction(action: string): ListTagReq {
        this['action'] = action;
        return this;
    }
    public withMatches(matches: Array<Match>): ListTagReq {
        this['matches'] = matches;
        return this;
    }
}