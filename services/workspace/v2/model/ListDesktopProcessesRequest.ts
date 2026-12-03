

export class ListDesktopProcessesRequest {
    private 'desktop_id'?: string;
    public offset?: number;
    public limit?: number;
    public constructor(desktopId?: string) { 
        this['desktop_id'] = desktopId;
    }
    public withDesktopId(desktopId: string): ListDesktopProcessesRequest {
        this['desktop_id'] = desktopId;
        return this;
    }
    public set desktopId(desktopId: string  | undefined) {
        this['desktop_id'] = desktopId;
    }
    public get desktopId(): string | undefined {
        return this['desktop_id'];
    }
    public withOffset(offset: number): ListDesktopProcessesRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListDesktopProcessesRequest {
        this['limit'] = limit;
        return this;
    }
}