import { CoreGatewayUpdateMcpProtocolConfiguration } from './CoreGatewayUpdateMcpProtocolConfiguration';


export class CoreGatewayUpdateProtocolConfiguration {
    public mcp?: CoreGatewayUpdateMcpProtocolConfiguration;
    public constructor() { 
    }
    public withMcp(mcp: CoreGatewayUpdateMcpProtocolConfiguration): CoreGatewayUpdateProtocolConfiguration {
        this['mcp'] = mcp;
        return this;
    }
}