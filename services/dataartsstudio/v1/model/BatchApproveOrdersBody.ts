

export class BatchApproveOrdersBody {
    public ids?: Array<string>;
    public reason?: string;
    public constructor(ids?: Array<string>) { 
        this['ids'] = ids;
    }
    public withIds(ids: Array<string>): BatchApproveOrdersBody {
        this['ids'] = ids;
        return this;
    }
    public withReason(reason: string): BatchApproveOrdersBody {
        this['reason'] = reason;
        return this;
    }
}