import { OpsTmsMatch } from './OpsTmsMatch';
import { OpsTmsTagFilter } from './OpsTmsTagFilter';


export class OpsQueryResourceInstancesFilterRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<OpsTmsTagFilter>;
    private 'sys_tags'?: Array<OpsTmsTagFilter>;
    public matches?: Array<OpsTmsMatch>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): OpsQueryResourceInstancesFilterRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<OpsTmsTagFilter>): OpsQueryResourceInstancesFilterRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withSysTags(sysTags: Array<OpsTmsTagFilter>): OpsQueryResourceInstancesFilterRequestBody {
        this['sys_tags'] = sysTags;
        return this;
    }
    public set sysTags(sysTags: Array<OpsTmsTagFilter>  | undefined) {
        this['sys_tags'] = sysTags;
    }
    public get sysTags(): Array<OpsTmsTagFilter> | undefined {
        return this['sys_tags'];
    }
    public withMatches(matches: Array<OpsTmsMatch>): OpsQueryResourceInstancesFilterRequestBody {
        this['matches'] = matches;
        return this;
    }
}