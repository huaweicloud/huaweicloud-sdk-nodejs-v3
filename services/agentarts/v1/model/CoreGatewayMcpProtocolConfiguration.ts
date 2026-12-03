import { CoreGatewaySearchConfiguration } from './CoreGatewaySearchConfiguration';
import { CoreGatewaySessionConfiguration } from './CoreGatewaySessionConfiguration';


export class CoreGatewayMcpProtocolConfiguration {
    private 'search_configuration'?: CoreGatewaySearchConfiguration;
    private 'supported_versions'?: Array<string>;
    private 'session_configuration'?: CoreGatewaySessionConfiguration;
    public constructor() { 
    }
    public withSearchConfiguration(searchConfiguration: CoreGatewaySearchConfiguration): CoreGatewayMcpProtocolConfiguration {
        this['search_configuration'] = searchConfiguration;
        return this;
    }
    public set searchConfiguration(searchConfiguration: CoreGatewaySearchConfiguration  | undefined) {
        this['search_configuration'] = searchConfiguration;
    }
    public get searchConfiguration(): CoreGatewaySearchConfiguration | undefined {
        return this['search_configuration'];
    }
    public withSupportedVersions(supportedVersions: Array<string>): CoreGatewayMcpProtocolConfiguration {
        this['supported_versions'] = supportedVersions;
        return this;
    }
    public set supportedVersions(supportedVersions: Array<string>  | undefined) {
        this['supported_versions'] = supportedVersions;
    }
    public get supportedVersions(): Array<string> | undefined {
        return this['supported_versions'];
    }
    public withSessionConfiguration(sessionConfiguration: CoreGatewaySessionConfiguration): CoreGatewayMcpProtocolConfiguration {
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