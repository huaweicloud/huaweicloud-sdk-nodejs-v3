import { ApprovalBatchApproveResult } from './ApprovalBatchApproveResult';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchApproveApprovalOpenApiResponse extends SdkResponse {
    public results?: Array<ApprovalBatchApproveResult>;
    public constructor() { 
        super();
    }
    public withResults(results: Array<ApprovalBatchApproveResult>): BatchApproveApprovalOpenApiResponse {
        this['results'] = results;
        return this;
    }
}