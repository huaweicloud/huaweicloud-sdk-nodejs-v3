import { BatchCreateCoreBrowserProfileTagsRequestBody } from './BatchCreateCoreBrowserProfileTagsRequestBody';


export class BatchCreateCoreBrowserProfileTagsRequest {
    private 'X-Hw-Agentarts-Browser-Profile-Id'?: string;
    public body?: BatchCreateCoreBrowserProfileTagsRequestBody;
    public constructor(xHwAgentartsBrowserProfileId?: string) { 
        this['X-Hw-Agentarts-Browser-Profile-Id'] = xHwAgentartsBrowserProfileId;
    }
    public withXHwAgentartsBrowserProfileId(xHwAgentartsBrowserProfileId: string): BatchCreateCoreBrowserProfileTagsRequest {
        this['X-Hw-Agentarts-Browser-Profile-Id'] = xHwAgentartsBrowserProfileId;
        return this;
    }
    public set xHwAgentartsBrowserProfileId(xHwAgentartsBrowserProfileId: string  | undefined) {
        this['X-Hw-Agentarts-Browser-Profile-Id'] = xHwAgentartsBrowserProfileId;
    }
    public get xHwAgentartsBrowserProfileId(): string | undefined {
        return this['X-Hw-Agentarts-Browser-Profile-Id'];
    }
    public withBody(body: BatchCreateCoreBrowserProfileTagsRequestBody): BatchCreateCoreBrowserProfileTagsRequest {
        this['body'] = body;
        return this;
    }
}