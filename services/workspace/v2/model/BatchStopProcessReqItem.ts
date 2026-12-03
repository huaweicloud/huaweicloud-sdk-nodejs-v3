

export class BatchStopProcessReqItem {
    public pid?: number;
    private 'start_time'?: number;
    public constructor(pid?: number, startTime?: number) { 
        this['pid'] = pid;
        this['start_time'] = startTime;
    }
    public withPid(pid: number): BatchStopProcessReqItem {
        this['pid'] = pid;
        return this;
    }
    public withStartTime(startTime: number): BatchStopProcessReqItem {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: number  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): number | undefined {
        return this['start_time'];
    }
}