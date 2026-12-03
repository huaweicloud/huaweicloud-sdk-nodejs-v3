import { CoreGatewayCloudServiceApiTargetConfiguration } from './CoreGatewayCloudServiceApiTargetConfiguration';
import { CoreGatewayDedicatedGatewayApiTargetConfiguration } from './CoreGatewayDedicatedGatewayApiTargetConfiguration';
import { CoreGatewayMcpServerTargetConfiguration } from './CoreGatewayMcpServerTargetConfiguration';
import { CoreGatewayOpenApiTargetConfiguration } from './CoreGatewayOpenApiTargetConfiguration';
import { CoreGatewayTargetInferenceConfiguration } from './CoreGatewayTargetInferenceConfiguration';


export class CoreGatewayTargetConfiguration {
    private 'mcp_server'?: CoreGatewayMcpServerTargetConfiguration;
    public openapi?: CoreGatewayOpenApiTargetConfiguration;
    private 'dedicated_gateway_api'?: CoreGatewayDedicatedGatewayApiTargetConfiguration;
    private 'cloud_service_open_api'?: CoreGatewayCloudServiceApiTargetConfiguration;
    public inference?: CoreGatewayTargetInferenceConfiguration;
    public constructor() { 
    }
    public withMcpServer(mcpServer: CoreGatewayMcpServerTargetConfiguration): CoreGatewayTargetConfiguration {
        this['mcp_server'] = mcpServer;
        return this;
    }
    public set mcpServer(mcpServer: CoreGatewayMcpServerTargetConfiguration  | undefined) {
        this['mcp_server'] = mcpServer;
    }
    public get mcpServer(): CoreGatewayMcpServerTargetConfiguration | undefined {
        return this['mcp_server'];
    }
    public withOpenapi(openapi: CoreGatewayOpenApiTargetConfiguration): CoreGatewayTargetConfiguration {
        this['openapi'] = openapi;
        return this;
    }
    public withDedicatedGatewayApi(dedicatedGatewayApi: CoreGatewayDedicatedGatewayApiTargetConfiguration): CoreGatewayTargetConfiguration {
        this['dedicated_gateway_api'] = dedicatedGatewayApi;
        return this;
    }
    public set dedicatedGatewayApi(dedicatedGatewayApi: CoreGatewayDedicatedGatewayApiTargetConfiguration  | undefined) {
        this['dedicated_gateway_api'] = dedicatedGatewayApi;
    }
    public get dedicatedGatewayApi(): CoreGatewayDedicatedGatewayApiTargetConfiguration | undefined {
        return this['dedicated_gateway_api'];
    }
    public withCloudServiceOpenApi(cloudServiceOpenApi: CoreGatewayCloudServiceApiTargetConfiguration): CoreGatewayTargetConfiguration {
        this['cloud_service_open_api'] = cloudServiceOpenApi;
        return this;
    }
    public set cloudServiceOpenApi(cloudServiceOpenApi: CoreGatewayCloudServiceApiTargetConfiguration  | undefined) {
        this['cloud_service_open_api'] = cloudServiceOpenApi;
    }
    public get cloudServiceOpenApi(): CoreGatewayCloudServiceApiTargetConfiguration | undefined {
        return this['cloud_service_open_api'];
    }
    public withInference(inference: CoreGatewayTargetInferenceConfiguration): CoreGatewayTargetConfiguration {
        this['inference'] = inference;
        return this;
    }
}