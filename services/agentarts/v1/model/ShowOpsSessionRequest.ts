

export class ShowOpsSessionRequest {
    private 'session_id'?: string;
    public constructor(sessionId?: string) { 
        this['session_id'] = sessionId;
    }
    public withSessionId(sessionId: string): ShowOpsSessionRequest {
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