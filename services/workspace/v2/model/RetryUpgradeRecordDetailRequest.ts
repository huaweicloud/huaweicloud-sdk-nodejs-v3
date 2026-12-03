import { RetryUpgradeRecordDetailRequestBody } from './RetryUpgradeRecordDetailRequestBody';


export class RetryUpgradeRecordDetailRequest {
    private 'record_id'?: number;
    public body?: RetryUpgradeRecordDetailRequestBody;
    public constructor(recordId?: number) { 
        this['record_id'] = recordId;
    }
    public withRecordId(recordId: number): RetryUpgradeRecordDetailRequest {
        this['record_id'] = recordId;
        return this;
    }
    public set recordId(recordId: number  | undefined) {
        this['record_id'] = recordId;
    }
    public get recordId(): number | undefined {
        return this['record_id'];
    }
    public withBody(body: RetryUpgradeRecordDetailRequestBody): RetryUpgradeRecordDetailRequest {
        this['body'] = body;
        return this;
    }
}