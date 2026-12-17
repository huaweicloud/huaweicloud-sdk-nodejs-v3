import { SimpleTopNDimItem } from './SimpleTopNDimItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListSimpleTopNDimsResponse extends SdkResponse {
    public top?: Array<SimpleTopNDimItem>;
    public constructor() { 
        super();
    }
    public withTop(top: Array<SimpleTopNDimItem>): ListSimpleTopNDimsResponse {
        this['top'] = top;
        return this;
    }
}