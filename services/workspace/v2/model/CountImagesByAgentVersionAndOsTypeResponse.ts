import { ImageCountByAgentVersion } from './ImageCountByAgentVersion';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CountImagesByAgentVersionAndOsTypeResponse extends SdkResponse {
    public items?: Array<ImageCountByAgentVersion>;
    public constructor() { 
        super();
    }
    public withItems(items: Array<ImageCountByAgentVersion>): CountImagesByAgentVersionAndOsTypeResponse {
        this['items'] = items;
        return this;
    }
}