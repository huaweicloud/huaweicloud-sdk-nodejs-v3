

export class ListCoreToolSupportedFeaturesRequest {
    private 'tool_id'?: string;
    public limit?: number;
    public offset?: number;
    public constructor(toolId?: string) { 
        this['tool_id'] = toolId;
    }
    public withToolId(toolId: string): ListCoreToolSupportedFeaturesRequest {
        this['tool_id'] = toolId;
        return this;
    }
    public set toolId(toolId: string  | undefined) {
        this['tool_id'] = toolId;
    }
    public get toolId(): string | undefined {
        return this['tool_id'];
    }
    public withLimit(limit: number): ListCoreToolSupportedFeaturesRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreToolSupportedFeaturesRequest {
        this['offset'] = offset;
        return this;
    }
}