import { SpaceModelNetworkConfigurationResponse } from './SpaceModelNetworkConfigurationResponse';


export class SpaceModelProviderResponse {
    private 'model_provider_id'?: string;
    private 'network_configuration'?: SpaceModelNetworkConfigurationResponse;
    public constructor(modelProviderId?: string, networkConfiguration?: SpaceModelNetworkConfigurationResponse) { 
        this['model_provider_id'] = modelProviderId;
        this['network_configuration'] = networkConfiguration;
    }
    public withModelProviderId(modelProviderId: string): SpaceModelProviderResponse {
        this['model_provider_id'] = modelProviderId;
        return this;
    }
    public set modelProviderId(modelProviderId: string  | undefined) {
        this['model_provider_id'] = modelProviderId;
    }
    public get modelProviderId(): string | undefined {
        return this['model_provider_id'];
    }
    public withNetworkConfiguration(networkConfiguration: SpaceModelNetworkConfigurationResponse): SpaceModelProviderResponse {
        this['network_configuration'] = networkConfiguration;
        return this;
    }
    public set networkConfiguration(networkConfiguration: SpaceModelNetworkConfigurationResponse  | undefined) {
        this['network_configuration'] = networkConfiguration;
    }
    public get networkConfiguration(): SpaceModelNetworkConfigurationResponse | undefined {
        return this['network_configuration'];
    }
}