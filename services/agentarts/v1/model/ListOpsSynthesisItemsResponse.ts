import { EvaluationOpsSynthesisItem } from './EvaluationOpsSynthesisItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsSynthesisItemsResponse extends SdkResponse {
    public items?: Array<EvaluationOpsSynthesisItem>;
    public constructor() { 
        super();
    }
    public withItems(items: Array<EvaluationOpsSynthesisItem>): ListOpsSynthesisItemsResponse {
        this['items'] = items;
        return this;
    }
}