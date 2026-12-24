import { ApprovalBatchApproveResult } from './ApprovalBatchApproveResult';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchRejectApprovalOpenApiResponse extends SdkResponse {
    public results?: Array<ApprovalBatchApproveResult>;
    public constructor() { 
        super();
    }
    public withResults(results: Array<ApprovalBatchApproveResult>): BatchRejectApprovalOpenApiResponse {
        this['results'] = results;
        return this;
    }
}