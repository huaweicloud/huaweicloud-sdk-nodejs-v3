

export class RetryUpgradeRecordDetailRequestBody {
    private 'object_id'?: string;
    public constructor() { 
    }
    public withObjectId(objectId: string): RetryUpgradeRecordDetailRequestBody {
        this['object_id'] = objectId;
        return this;
    }
    public set objectId(objectId: string  | undefined) {
        this['object_id'] = objectId;
    }
    public get objectId(): string | undefined {
        return this['object_id'];
    }
}