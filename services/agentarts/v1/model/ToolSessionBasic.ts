

export class ToolSessionBasic {
    private 'session_id'?: string;
    private 'session_name'?: string;
    public status?: string;
    private 'created_at'?: string;
    public constructor() { 
    }
    public withSessionId(sessionId: string): ToolSessionBasic {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withSessionName(sessionName: string): ToolSessionBasic {
        this['session_name'] = sessionName;
        return this;
    }
    public set sessionName(sessionName: string  | undefined) {
        this['session_name'] = sessionName;
    }
    public get sessionName(): string | undefined {
        return this['session_name'];
    }
    public withStatus(status: string): ToolSessionBasic {
        this['status'] = status;
        return this;
    }
    public withCreatedAt(createdAt: string): ToolSessionBasic {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: string  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): string | undefined {
        return this['created_at'];
    }
}