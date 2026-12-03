

export class ShowCoreBrowserSessionRequest {
    private 'browser_id'?: string;
    private 'X-HW-AgentArts-Code-Interpreter-Session-Id'?: string;
    public constructor(browserId?: string, xHWAgentArtsCodeInterpreterSessionId?: string) { 
        this['browser_id'] = browserId;
        this['X-HW-AgentArts-Code-Interpreter-Session-Id'] = xHWAgentArtsCodeInterpreterSessionId;
    }
    public withBrowserId(browserId: string): ShowCoreBrowserSessionRequest {
        this['browser_id'] = browserId;
        return this;
    }
    public set browserId(browserId: string  | undefined) {
        this['browser_id'] = browserId;
    }
    public get browserId(): string | undefined {
        return this['browser_id'];
    }
    public withXHWAgentArtsCodeInterpreterSessionId(xHWAgentArtsCodeInterpreterSessionId: string): ShowCoreBrowserSessionRequest {
        this['X-HW-AgentArts-Code-Interpreter-Session-Id'] = xHWAgentArtsCodeInterpreterSessionId;
        return this;
    }
    public set xHWAgentArtsCodeInterpreterSessionId(xHWAgentArtsCodeInterpreterSessionId: string  | undefined) {
        this['X-HW-AgentArts-Code-Interpreter-Session-Id'] = xHWAgentArtsCodeInterpreterSessionId;
    }
    public get xHWAgentArtsCodeInterpreterSessionId(): string | undefined {
        return this['X-HW-AgentArts-Code-Interpreter-Session-Id'];
    }
}