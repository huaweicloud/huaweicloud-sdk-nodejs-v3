import { OpsTmsTag } from './OpsTmsTag';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsEvaluationTaskTagsResponse extends SdkResponse {
    public tags?: Array<OpsTmsTag>;
    private 'sys_tags'?: Array<OpsTmsTag>;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<OpsTmsTag>): ListOpsEvaluationTaskTagsResponse {
        this['tags'] = tags;
        return this;
    }
    public withSysTags(sysTags: Array<OpsTmsTag>): ListOpsEvaluationTaskTagsResponse {
        this['sys_tags'] = sysTags;
        return this;
    }
    public set sysTags(sysTags: Array<OpsTmsTag>  | undefined) {
        this['sys_tags'] = sysTags;
    }
    public get sysTags(): Array<OpsTmsTag> | undefined {
        return this['sys_tags'];
    }
}