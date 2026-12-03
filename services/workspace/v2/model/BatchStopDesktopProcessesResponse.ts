import { BatchStopProcessResult } from './BatchStopProcessResult';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchStopDesktopProcessesResponse extends SdkResponse {
    public total?: number;
    private 'success_count'?: number;
    private 'fail_count'?: number;
    public results?: Array<BatchStopProcessResult>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): BatchStopDesktopProcessesResponse {
        this['total'] = total;
        return this;
    }
    public withSuccessCount(successCount: number): BatchStopDesktopProcessesResponse {
        this['success_count'] = successCount;
        return this;
    }
    public set successCount(successCount: number  | undefined) {
        this['success_count'] = successCount;
    }
    public get successCount(): number | undefined {
        return this['success_count'];
    }
    public withFailCount(failCount: number): BatchStopDesktopProcessesResponse {
        this['fail_count'] = failCount;
        return this;
    }
    public set failCount(failCount: number  | undefined) {
        this['fail_count'] = failCount;
    }
    public get failCount(): number | undefined {
        return this['fail_count'];
    }
    public withResults(results: Array<BatchStopProcessResult>): BatchStopDesktopProcessesResponse {
        this['results'] = results;
        return this;
    }
}