import { BatchStopDesktopProcessesReq } from './BatchStopDesktopProcessesReq';


export class BatchStopDesktopProcessesRequest {
    private 'desktop_id'?: string;
    public body?: BatchStopDesktopProcessesReq;
    public constructor(desktopId?: string) { 
        this['desktop_id'] = desktopId;
    }
    public withDesktopId(desktopId: string): BatchStopDesktopProcessesRequest {
        this['desktop_id'] = desktopId;
        return this;
    }
    public set desktopId(desktopId: string  | undefined) {
        this['desktop_id'] = desktopId;
    }
    public get desktopId(): string | undefined {
        return this['desktop_id'];
    }
    public withBody(body: BatchStopDesktopProcessesReq): BatchStopDesktopProcessesRequest {
        this['body'] = body;
        return this;
    }
}