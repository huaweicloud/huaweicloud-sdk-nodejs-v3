import { CoreModelProviderCredentialConfiguration } from './CoreModelProviderCredentialConfiguration';
import { CoreModelProviderOutboundNetworkConfiguration } from './CoreModelProviderOutboundNetworkConfiguration';
import { CoreModelProviderTag } from './CoreModelProviderTag';


export class CoreModelProviderBaseInfo {
    public name?: string;
    private 'base_url'?: string;
    private 'credential_configuration'?: CoreModelProviderCredentialConfiguration;
    private 'network_configuration'?: CoreModelProviderOutboundNetworkConfiguration;
    public description?: string;
    public tags?: Array<CoreModelProviderTag>;
    public constructor() { 
    }
    public withName(name: string): CoreModelProviderBaseInfo {
        this['name'] = name;
        return this;
    }
    public withBaseUrl(baseUrl: string): CoreModelProviderBaseInfo {
        this['base_url'] = baseUrl;
        return this;
    }
    public set baseUrl(baseUrl: string  | undefined) {
        this['base_url'] = baseUrl;
    }
    public get baseUrl(): string | undefined {
        return this['base_url'];
    }
    public withCredentialConfiguration(credentialConfiguration: CoreModelProviderCredentialConfiguration): CoreModelProviderBaseInfo {
        this['credential_configuration'] = credentialConfiguration;
        return this;
    }
    public set credentialConfiguration(credentialConfiguration: CoreModelProviderCredentialConfiguration  | undefined) {
        this['credential_configuration'] = credentialConfiguration;
    }
    public get credentialConfiguration(): CoreModelProviderCredentialConfiguration | undefined {
        return this['credential_configuration'];
    }
    public withNetworkConfiguration(networkConfiguration: CoreModelProviderOutboundNetworkConfiguration): CoreModelProviderBaseInfo {
        this['network_configuration'] = networkConfiguration;
        return this;
    }
    public set networkConfiguration(networkConfiguration: CoreModelProviderOutboundNetworkConfiguration  | undefined) {
        this['network_configuration'] = networkConfiguration;
    }
    public get networkConfiguration(): CoreModelProviderOutboundNetworkConfiguration | undefined {
        return this['network_configuration'];
    }
    public withDescription(description: string): CoreModelProviderBaseInfo {
        this['description'] = description;
        return this;
    }
    public withTags(tags: Array<CoreModelProviderTag>): CoreModelProviderBaseInfo {
        this['tags'] = tags;
        return this;
    }
}