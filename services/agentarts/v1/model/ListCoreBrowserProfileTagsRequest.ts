

export class ListCoreBrowserProfileTagsRequest {
    private 'X-Hw-Agentarts-Browser-Profile-Id'?: string;
    public constructor(xHwAgentartsBrowserProfileId?: string) { 
        this['X-Hw-Agentarts-Browser-Profile-Id'] = xHwAgentartsBrowserProfileId;
    }
    public withXHwAgentartsBrowserProfileId(xHwAgentartsBrowserProfileId: string): ListCoreBrowserProfileTagsRequest {
        this['X-Hw-Agentarts-Browser-Profile-Id'] = xHwAgentartsBrowserProfileId;
        return this;
    }
    public set xHwAgentartsBrowserProfileId(xHwAgentartsBrowserProfileId: string  | undefined) {
        this['X-Hw-Agentarts-Browser-Profile-Id'] = xHwAgentartsBrowserProfileId;
    }
    public get xHwAgentartsBrowserProfileId(): string | undefined {
        return this['X-Hw-Agentarts-Browser-Profile-Id'];
    }
}