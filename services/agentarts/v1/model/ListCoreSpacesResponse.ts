import { CoreSpaceSummary } from './CoreSpaceSummary';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreSpacesResponse extends SdkResponse {
    public spaces?: Array<CoreSpaceSummary>;
    public size?: number;
    public total?: number;
    public constructor() { 
        super();
    }
    public withSpaces(spaces: Array<CoreSpaceSummary>): ListCoreSpacesResponse {
        this['spaces'] = spaces;
        return this;
    }
    public withSize(size: number): ListCoreSpacesResponse {
        this['size'] = size;
        return this;
    }
    public withTotal(total: number): ListCoreSpacesResponse {
        this['total'] = total;
        return this;
    }
}