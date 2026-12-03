import { CoreGatewayMcpProtocolConfiguration } from './CoreGatewayMcpProtocolConfiguration';


export class CoreGatewayProtocolConfiguration {
    public mcp?: CoreGatewayMcpProtocolConfiguration;
    public constructor() { 
    }
    public withMcp(mcp: CoreGatewayMcpProtocolConfiguration): CoreGatewayProtocolConfiguration {
        this['mcp'] = mcp;
        return this;
    }
}