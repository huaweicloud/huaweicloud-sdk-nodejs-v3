import { OpsTmsTagFilter } from './OpsTmsTagFilter';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListAllOpsEvaluationTaskTmsTagsResponse extends SdkResponse {
    public tags?: Array<OpsTmsTagFilter>;
    private 'sys_tags'?: Array<OpsTmsTagFilter>;
    private 'total_count'?: number;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<OpsTmsTagFilter>): ListAllOpsEvaluationTaskTmsTagsResponse {
        this['tags'] = tags;
        return this;
    }
    public withSysTags(sysTags: Array<OpsTmsTagFilter>): ListAllOpsEvaluationTaskTmsTagsResponse {
        this['sys_tags'] = sysTags;
        return this;
    }
    public set sysTags(sysTags: Array<OpsTmsTagFilter>  | undefined) {
        this['sys_tags'] = sysTags;
    }
    public get sysTags(): Array<OpsTmsTagFilter> | undefined {
        return this['sys_tags'];
    }
    public withTotalCount(totalCount: number): ListAllOpsEvaluationTaskTmsTagsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
}