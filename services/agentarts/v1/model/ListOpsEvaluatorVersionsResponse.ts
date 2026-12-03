import { ListOpsEvaluatorVersionsResponseBodyVersions } from './ListOpsEvaluatorVersionsResponseBodyVersions';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsEvaluatorVersionsResponse extends SdkResponse {
    public total?: number;
    public versions?: Array<ListOpsEvaluatorVersionsResponseBodyVersions>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListOpsEvaluatorVersionsResponse {
        this['total'] = total;
        return this;
    }
    public withVersions(versions: Array<ListOpsEvaluatorVersionsResponseBodyVersions>): ListOpsEvaluatorVersionsResponse {
        this['versions'] = versions;
        return this;
    }
}