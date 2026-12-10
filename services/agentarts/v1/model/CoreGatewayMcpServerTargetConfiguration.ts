

export class CoreGatewayMcpServerTargetConfiguration {
    public endpoint?: string;
    private 'server_type'?: CoreGatewayMcpServerTargetConfigurationServerTypeEnum | string;
    private 'mcp_instance_id'?: string;
    private 'mcp_instance_source'?: CoreGatewayMcpServerTargetConfigurationMcpInstanceSourceEnum | string;
    public constructor() { 
    }
    public withEndpoint(endpoint: string): CoreGatewayMcpServerTargetConfiguration {
        this['endpoint'] = endpoint;
        return this;
    }
    public withServerType(serverType: CoreGatewayMcpServerTargetConfigurationServerTypeEnum | string): CoreGatewayMcpServerTargetConfiguration {
        this['server_type'] = serverType;
        return this;
    }
    public set serverType(serverType: CoreGatewayMcpServerTargetConfigurationServerTypeEnum | string  | undefined) {
        this['server_type'] = serverType;
    }
    public get serverType(): CoreGatewayMcpServerTargetConfigurationServerTypeEnum | string | undefined {
        return this['server_type'];
    }
    public withMcpInstanceId(mcpInstanceId: string): CoreGatewayMcpServerTargetConfiguration {
        this['mcp_instance_id'] = mcpInstanceId;
        return this;
    }
    public set mcpInstanceId(mcpInstanceId: string  | undefined) {
        this['mcp_instance_id'] = mcpInstanceId;
    }
    public get mcpInstanceId(): string | undefined {
        return this['mcp_instance_id'];
    }
    public withMcpInstanceSource(mcpInstanceSource: CoreGatewayMcpServerTargetConfigurationMcpInstanceSourceEnum | string): CoreGatewayMcpServerTargetConfiguration {
        this['mcp_instance_source'] = mcpInstanceSource;
        return this;
    }
    public set mcpInstanceSource(mcpInstanceSource: CoreGatewayMcpServerTargetConfigurationMcpInstanceSourceEnum | string  | undefined) {
        this['mcp_instance_source'] = mcpInstanceSource;
    }
    public get mcpInstanceSource(): CoreGatewayMcpServerTargetConfigurationMcpInstanceSourceEnum | string | undefined {
        return this['mcp_instance_source'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreGatewayMcpServerTargetConfigurationServerTypeEnum {
    SSE = 'sse',
    STREAMABLE_HTTP = 'streamable_http'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreGatewayMcpServerTargetConfigurationMcpInstanceSourceEnum {
    STUDIO = 'studio',
    RUNTIME = 'runtime',
    OTHER = 'other'
}
