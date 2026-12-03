

export class ListOpsSynthesisTasksRequest {
    public status?: ListOpsSynthesisTasksRequestStatusEnum | string;
    public name?: string;
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withStatus(status: ListOpsSynthesisTasksRequestStatusEnum | string): ListOpsSynthesisTasksRequest {
        this['status'] = status;
        return this;
    }
    public withName(name: string): ListOpsSynthesisTasksRequest {
        this['name'] = name;
        return this;
    }
    public withOffset(offset: number): ListOpsSynthesisTasksRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsSynthesisTasksRequest {
        this['limit'] = limit;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListOpsSynthesisTasksRequestStatusEnum {
    PENDING = 'pending',
    RUNNING = 'running',
    COMPLETED = 'completed',
    FAILED = 'failed',
    STOPPED = 'stopped'
}
