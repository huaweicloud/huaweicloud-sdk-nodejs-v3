

export class ListInstanceStatisticsRequest {
    private 'ai_agent_type'?: string;
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withAiAgentType(aiAgentType: string): ListInstanceStatisticsRequest {
        this['ai_agent_type'] = aiAgentType;
        return this;
    }
    public set aiAgentType(aiAgentType: string  | undefined) {
        this['ai_agent_type'] = aiAgentType;
    }
    public get aiAgentType(): string | undefined {
        return this['ai_agent_type'];
    }
    public withOffset(offset: number): ListInstanceStatisticsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListInstanceStatisticsRequest {
        this['limit'] = limit;
        return this;
    }
}