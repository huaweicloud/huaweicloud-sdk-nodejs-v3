

export class StopCoreBrowserSessionRequest {
    private 'browser_id'?: string;
    private 'session_id'?: string;
    public constructor(browserId?: string, sessionId?: string) { 
        this['browser_id'] = browserId;
        this['session_id'] = sessionId;
    }
    public withBrowserId(browserId: string): StopCoreBrowserSessionRequest {
        this['browser_id'] = browserId;
        return this;
    }
    public set browserId(browserId: string  | undefined) {
        this['browser_id'] = browserId;
    }
    public get browserId(): string | undefined {
        return this['browser_id'];
    }
    public withSessionId(sessionId: string): StopCoreBrowserSessionRequest {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
}