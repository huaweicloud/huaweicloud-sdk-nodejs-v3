import { OpsFailureSession } from './OpsFailureSession';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsAnalysisTaskFailureAffectedSessionsResponse extends SdkResponse {
    public total?: number;
    public sessions?: Array<OpsFailureSession>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListOpsAnalysisTaskFailureAffectedSessionsResponse {
        this['total'] = total;
        return this;
    }
    public withSessions(sessions: Array<OpsFailureSession>): ListOpsAnalysisTaskFailureAffectedSessionsResponse {
        this['sessions'] = sessions;
        return this;
    }
}