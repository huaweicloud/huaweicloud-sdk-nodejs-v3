import { OpsVersionInfo } from './OpsVersionInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsDatasetVersionsResponse extends SdkResponse {
    public versions?: Array<OpsVersionInfo>;
    public total?: number;
    public constructor() { 
        super();
    }
    public withVersions(versions: Array<OpsVersionInfo>): ListOpsDatasetVersionsResponse {
        this['versions'] = versions;
        return this;
    }
    public withTotal(total: number): ListOpsDatasetVersionsResponse {
        this['total'] = total;
        return this;
    }
}