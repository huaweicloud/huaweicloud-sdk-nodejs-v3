

export class BatchRejectOrdersBody {
    public ids?: Array<string>;
    public reason?: string;
    public constructor(ids?: Array<string>) { 
        this['ids'] = ids;
    }
    public withIds(ids: Array<string>): BatchRejectOrdersBody {
        this['ids'] = ids;
        return this;
    }
    public withReason(reason: string): BatchRejectOrdersBody {
        this['reason'] = reason;
        return this;
    }
}