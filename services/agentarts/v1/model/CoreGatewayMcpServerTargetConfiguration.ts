

export class CoreGatewayMcpServerTargetConfiguration {
    public endpoint?: string;
    private 'server_type'?: CoreGatewayMcpServerTargetConfigurationServerTypeEnum | string;
    public constructor(endpoint?: string, serverType?: string) { 
        this['endpoint'] = endpoint;
        this['server_type'] = serverType;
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
}

/**
    * @export
    * @enum {string}
    */
export enum CoreGatewayMcpServerTargetConfigurationServerTypeEnum {
    SSE = 'sse',
    STREAMABLE_HTTP = 'streamable_http'
}
