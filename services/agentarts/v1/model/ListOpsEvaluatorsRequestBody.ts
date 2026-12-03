import { EvaluationOpsFilterOption } from './EvaluationOpsFilterOption';


export class ListOpsEvaluatorsRequestBody {
    public builtin?: boolean;
    private 'filter_option'?: EvaluationOpsFilterOption;
    private 'page_size'?: number;
    private 'page_number'?: number;
    private 'tag_key_exists'?: Array<string>;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: string;
    public constructor() { 
    }
    public withBuiltin(builtin: boolean): ListOpsEvaluatorsRequestBody {
        this['builtin'] = builtin;
        return this;
    }
    public withFilterOption(filterOption: EvaluationOpsFilterOption): ListOpsEvaluatorsRequestBody {
        this['filter_option'] = filterOption;
        return this;
    }
    public set filterOption(filterOption: EvaluationOpsFilterOption  | undefined) {
        this['filter_option'] = filterOption;
    }
    public get filterOption(): EvaluationOpsFilterOption | undefined {
        return this['filter_option'];
    }
    public withPageSize(pageSize: number): ListOpsEvaluatorsRequestBody {
        this['page_size'] = pageSize;
        return this;
    }
    public set pageSize(pageSize: number  | undefined) {
        this['page_size'] = pageSize;
    }
    public get pageSize(): number | undefined {
        return this['page_size'];
    }
    public withPageNumber(pageNumber: number): ListOpsEvaluatorsRequestBody {
        this['page_number'] = pageNumber;
        return this;
    }
    public set pageNumber(pageNumber: number  | undefined) {
        this['page_number'] = pageNumber;
    }
    public get pageNumber(): number | undefined {
        return this['page_number'];
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListOpsEvaluatorsRequestBody {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListOpsEvaluatorsRequestBody {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListOpsEvaluatorsRequestBody {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: string): ListOpsEvaluatorsRequestBody {
        this['tag_match_policy'] = tagMatchPolicy;
        return this;
    }
    public set tagMatchPolicy(tagMatchPolicy: string  | undefined) {
        this['tag_match_policy'] = tagMatchPolicy;
    }
    public get tagMatchPolicy(): string | undefined {
        return this['tag_match_policy'];
    }
}