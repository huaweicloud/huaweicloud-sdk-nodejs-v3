import { OpsSessionDetail } from './OpsSessionDetail';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsSessionResponse extends SdkResponse {
    public total?: number;
    private 'session_list'?: Array<OpsSessionDetail>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListOpsSessionResponse {
        this['total'] = total;
        return this;
    }
    public withSessionList(sessionList: Array<OpsSessionDetail>): ListOpsSessionResponse {
        this['session_list'] = sessionList;
        return this;
    }
    public set sessionList(sessionList: Array<OpsSessionDetail>  | undefined) {
        this['session_list'] = sessionList;
    }
    public get sessionList(): Array<OpsSessionDetail> | undefined {
        return this['session_list'];
    }
}