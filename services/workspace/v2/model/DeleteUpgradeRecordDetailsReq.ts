

export class DeleteUpgradeRecordDetailsReq {
    public ids?: Array<number>;
    public constructor() { 
    }
    public withIds(ids: Array<number>): DeleteUpgradeRecordDetailsReq {
        this['ids'] = ids;
        return this;
    }
}