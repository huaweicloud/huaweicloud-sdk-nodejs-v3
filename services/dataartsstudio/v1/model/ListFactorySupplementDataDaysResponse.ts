import { SupplementDay } from './SupplementDay';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListFactorySupplementDataDaysResponse extends SdkResponse {
    public msg?: string;
    public rows?: Array<SupplementDay>;
    public success?: boolean;
    public total?: number;
    public constructor() { 
        super();
    }
    public withMsg(msg: string): ListFactorySupplementDataDaysResponse {
        this['msg'] = msg;
        return this;
    }
    public withRows(rows: Array<SupplementDay>): ListFactorySupplementDataDaysResponse {
        this['rows'] = rows;
        return this;
    }
    public withSuccess(success: boolean): ListFactorySupplementDataDaysResponse {
        this['success'] = success;
        return this;
    }
    public withTotal(total: number): ListFactorySupplementDataDaysResponse {
        this['total'] = total;
        return this;
    }
}