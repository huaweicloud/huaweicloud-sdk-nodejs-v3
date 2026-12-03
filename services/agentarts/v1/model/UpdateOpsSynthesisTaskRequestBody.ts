

export class UpdateOpsSynthesisTaskRequestBody {
    public status?: UpdateOpsSynthesisTaskRequestBodyStatusEnum | string;
    public constructor(status?: string) { 
        this['status'] = status;
    }
    public withStatus(status: UpdateOpsSynthesisTaskRequestBodyStatusEnum | string): UpdateOpsSynthesisTaskRequestBody {
        this['status'] = status;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateOpsSynthesisTaskRequestBodyStatusEnum {
    RUNNING = 'running',
    STOPPED = 'stopped'
}
