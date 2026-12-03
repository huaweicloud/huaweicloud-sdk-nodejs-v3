

export class BatchStopProcessResult {
    public pid?: number;
    public name?: string;
    public success?: boolean;
    public message?: string;
    public constructor() { 
    }
    public withPid(pid: number): BatchStopProcessResult {
        this['pid'] = pid;
        return this;
    }
    public withName(name: string): BatchStopProcessResult {
        this['name'] = name;
        return this;
    }
    public withSuccess(success: boolean): BatchStopProcessResult {
        this['success'] = success;
        return this;
    }
    public withMessage(message: string): BatchStopProcessResult {
        this['message'] = message;
        return this;
    }
}