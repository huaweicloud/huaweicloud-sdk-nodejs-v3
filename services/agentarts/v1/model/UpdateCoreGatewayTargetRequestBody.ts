import { CoreGatewayCredentialProviderConfiguration } from './CoreGatewayCredentialProviderConfiguration';
import { CoreGatewayTargetConfiguration } from './CoreGatewayTargetConfiguration';


export class UpdateCoreGatewayTargetRequestBody {
    public name?: string;
    public description?: string;
    private 'target_configuration'?: CoreGatewayTargetConfiguration;
    private 'credential_provider_configuration'?: CoreGatewayCredentialProviderConfiguration;
    public constructor() { 
    }
    public withName(name: string): UpdateCoreGatewayTargetRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateCoreGatewayTargetRequestBody {
        this['description'] = description;
        return this;
    }
    public withTargetConfiguration(targetConfiguration: CoreGatewayTargetConfiguration): UpdateCoreGatewayTargetRequestBody {
        this['target_configuration'] = targetConfiguration;
        return this;
    }
    public set targetConfiguration(targetConfiguration: CoreGatewayTargetConfiguration  | undefined) {
        this['target_configuration'] = targetConfiguration;
    }
    public get targetConfiguration(): CoreGatewayTargetConfiguration | undefined {
        return this['target_configuration'];
    }
    public withCredentialProviderConfiguration(credentialProviderConfiguration: CoreGatewayCredentialProviderConfiguration): UpdateCoreGatewayTargetRequestBody {
        this['credential_provider_configuration'] = credentialProviderConfiguration;
        return this;
    }
    public set credentialProviderConfiguration(credentialProviderConfiguration: CoreGatewayCredentialProviderConfiguration  | undefined) {
        this['credential_provider_configuration'] = credentialProviderConfiguration;
    }
    public get credentialProviderConfiguration(): CoreGatewayCredentialProviderConfiguration | undefined {
        return this['credential_provider_configuration'];
    }
}