

export class BatchDeleteOpsSynthesisTasksRequestBody {
    public ids?: Array<string>;
    public constructor(ids?: Array<string>) { 
        this['ids'] = ids;
    }
    public withIds(ids: Array<string>): BatchDeleteOpsSynthesisTasksRequestBody {
        this['ids'] = ids;
        return this;
    }
}