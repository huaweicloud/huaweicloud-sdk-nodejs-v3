import { SupplementDayInstance } from './SupplementDayInstance';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListFactorySupplementDataDayInstancesResponse extends SdkResponse {
    public msg?: string;
    public rows?: Array<SupplementDayInstance>;
    public success?: boolean;
    public total?: number;
    public constructor() { 
        super();
    }
    public withMsg(msg: string): ListFactorySupplementDataDayInstancesResponse {
        this['msg'] = msg;
        return this;
    }
    public withRows(rows: Array<SupplementDayInstance>): ListFactorySupplementDataDayInstancesResponse {
        this['rows'] = rows;
        return this;
    }
    public withSuccess(success: boolean): ListFactorySupplementDataDayInstancesResponse {
        this['success'] = success;
        return this;
    }
    public withTotal(total: number): ListFactorySupplementDataDayInstancesResponse {
        this['total'] = total;
        return this;
    }
}