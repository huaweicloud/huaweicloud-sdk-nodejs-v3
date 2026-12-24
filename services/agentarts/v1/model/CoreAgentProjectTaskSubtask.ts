

export class CoreAgentProjectTaskSubtask {
    public description?: string;
    public status?: CoreAgentProjectTaskSubtaskStatusEnum | string;
    public constructor(description?: string, status?: string) { 
        this['description'] = description;
        this['status'] = status;
    }
    public withDescription(description: string): CoreAgentProjectTaskSubtask {
        this['description'] = description;
        return this;
    }
    public withStatus(status: CoreAgentProjectTaskSubtaskStatusEnum | string): CoreAgentProjectTaskSubtask {
        this['status'] = status;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreAgentProjectTaskSubtaskStatusEnum {
    RUNNING = 'RUNNING',
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED',
    STOPPED = 'STOPPED'
}
