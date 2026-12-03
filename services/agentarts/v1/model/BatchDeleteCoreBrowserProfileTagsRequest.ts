import { BatchDeleteCoreBrowserProfileTagsRequestBody } from './BatchDeleteCoreBrowserProfileTagsRequestBody';


export class BatchDeleteCoreBrowserProfileTagsRequest {
    private 'X-Hw-Agentarts-Browser-Profile-Id'?: string;
    public body?: BatchDeleteCoreBrowserProfileTagsRequestBody;
    public constructor(xHwAgentartsBrowserProfileId?: string) { 
        this['X-Hw-Agentarts-Browser-Profile-Id'] = xHwAgentartsBrowserProfileId;
    }
    public withXHwAgentartsBrowserProfileId(xHwAgentartsBrowserProfileId: string): BatchDeleteCoreBrowserProfileTagsRequest {
        this['X-Hw-Agentarts-Browser-Profile-Id'] = xHwAgentartsBrowserProfileId;
        return this;
    }
    public set xHwAgentartsBrowserProfileId(xHwAgentartsBrowserProfileId: string  | undefined) {
        this['X-Hw-Agentarts-Browser-Profile-Id'] = xHwAgentartsBrowserProfileId;
    }
    public get xHwAgentartsBrowserProfileId(): string | undefined {
        return this['X-Hw-Agentarts-Browser-Profile-Id'];
    }
    public withBody(body: BatchDeleteCoreBrowserProfileTagsRequestBody): BatchDeleteCoreBrowserProfileTagsRequest {
        this['body'] = body;
        return this;
    }
}