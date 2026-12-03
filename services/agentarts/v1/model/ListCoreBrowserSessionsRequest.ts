

export class ListCoreBrowserSessionsRequest {
    private 'browser_id'?: string;
    public limit?: number;
    public offset?: number;
    private 'sort_key'?: ListCoreBrowserSessionsRequestSortKeyEnum | string;
    private 'sort_dir'?: ListCoreBrowserSessionsRequestSortDirEnum | string;
    private 'session_id'?: string;
    public status?: string;
    private 'session_name'?: string;
    public constructor(browserId?: string) { 
        this['browser_id'] = browserId;
    }
    public withBrowserId(browserId: string): ListCoreBrowserSessionsRequest {
        this['browser_id'] = browserId;
        return this;
    }
    public set browserId(browserId: string  | undefined) {
        this['browser_id'] = browserId;
    }
    public get browserId(): string | undefined {
        return this['browser_id'];
    }
    public withLimit(limit: number): ListCoreBrowserSessionsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreBrowserSessionsRequest {
        this['offset'] = offset;
        return this;
    }
    public withSortKey(sortKey: ListCoreBrowserSessionsRequestSortKeyEnum | string): ListCoreBrowserSessionsRequest {
        this['sort_key'] = sortKey;
        return this;
    }
    public set sortKey(sortKey: ListCoreBrowserSessionsRequestSortKeyEnum | string  | undefined) {
        this['sort_key'] = sortKey;
    }
    public get sortKey(): ListCoreBrowserSessionsRequestSortKeyEnum | string | undefined {
        return this['sort_key'];
    }
    public withSortDir(sortDir: ListCoreBrowserSessionsRequestSortDirEnum | string): ListCoreBrowserSessionsRequest {
        this['sort_dir'] = sortDir;
        return this;
    }
    public set sortDir(sortDir: ListCoreBrowserSessionsRequestSortDirEnum | string  | undefined) {
        this['sort_dir'] = sortDir;
    }
    public get sortDir(): ListCoreBrowserSessionsRequestSortDirEnum | string | undefined {
        return this['sort_dir'];
    }
    public withSessionId(sessionId: string): ListCoreBrowserSessionsRequest {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withStatus(status: string): ListCoreBrowserSessionsRequest {
        this['status'] = status;
        return this;
    }
    public withSessionName(sessionName: string): ListCoreBrowserSessionsRequest {
        this['session_name'] = sessionName;
        return this;
    }
    public set sessionName(sessionName: string  | undefined) {
        this['session_name'] = sessionName;
    }
    public get sessionName(): string | undefined {
        return this['session_name'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreBrowserSessionsRequestSortKeyEnum {
    CREATED_AT = 'created_at',
    UPDATED_AT = 'updated_at'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreBrowserSessionsRequestSortDirEnum {
    ASC = 'asc',
    DESC = 'desc'
}
