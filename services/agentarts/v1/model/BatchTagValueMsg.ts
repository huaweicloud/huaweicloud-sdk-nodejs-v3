

export class BatchTagValueMsg {
    public msg?: string;
    public code?: string;
    public constructor() { 
    }
    public withMsg(msg: string): BatchTagValueMsg {
        this['msg'] = msg;
        return this;
    }
    public withCode(code: string): BatchTagValueMsg {
        this['code'] = code;
        return this;
    }
}