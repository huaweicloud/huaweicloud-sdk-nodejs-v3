import { CoreGatewaySearchConfiguration } from './CoreGatewaySearchConfiguration';
import { CoreGatewaySessionConfiguration } from './CoreGatewaySessionConfiguration';


export class CoreGatewayUpdateMcpProtocolConfiguration {
    private 'search_configuration'?: CoreGatewaySearchConfiguration;
    private 'session_configuration'?: CoreGatewaySessionConfiguration;
    public constructor() { 
    }
    public withSearchConfiguration(searchConfiguration: CoreGatewaySearchConfiguration): CoreGatewayUpdateMcpProtocolConfiguration {
        this['search_configuration'] = searchConfiguration;
        return this;
    }
    public set searchConfiguration(searchConfiguration: CoreGatewaySearchConfiguration  | undefined) {
        this['search_configuration'] = searchConfiguration;
    }
    public get searchConfiguration(): CoreGatewaySearchConfiguration | undefined {
        return this['search_configuration'];
    }
    public withSessionConfiguration(sessionConfiguration: CoreGatewaySessionConfiguration): CoreGatewayUpdateMcpProtocolConfiguration {
        this['session_configuration'] = sessionConfiguration;
        return this;
    }
    public set sessionConfiguration(sessionConfiguration: CoreGatewaySessionConfiguration  | undefined) {
        this['session_configuration'] = sessionConfiguration;
    }
    public get sessionConfiguration(): CoreGatewaySessionConfiguration | undefined {
        return this['session_configuration'];
    }
}