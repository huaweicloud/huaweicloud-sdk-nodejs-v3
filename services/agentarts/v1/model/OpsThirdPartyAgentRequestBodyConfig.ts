

export class OpsThirdPartyAgentRequestBodyConfig {
    public content?: string;
    public constructor() { 
    }
    public withContent(content: string): OpsThirdPartyAgentRequestBodyConfig {
        this['content'] = content;
        return this;
    }
}