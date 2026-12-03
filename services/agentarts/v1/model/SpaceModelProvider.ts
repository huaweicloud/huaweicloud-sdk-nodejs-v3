import { SpaceModelNetworkConfiguration } from './SpaceModelNetworkConfiguration';


export class SpaceModelProvider {
    private 'model_provider_id'?: string;
    private 'network_configuration'?: SpaceModelNetworkConfiguration;
    public constructor(modelProviderId?: string, networkConfiguration?: SpaceModelNetworkConfiguration) { 
        this['model_provider_id'] = modelProviderId;
        this['network_configuration'] = networkConfiguration;
    }
    public withModelProviderId(modelProviderId: string): SpaceModelProvider {
        this['model_provider_id'] = modelProviderId;
        return this;
    }
    public set modelProviderId(modelProviderId: string  | undefined) {
        this['model_provider_id'] = modelProviderId;
    }
    public get modelProviderId(): string | undefined {
        return this['model_provider_id'];
    }
    public withNetworkConfiguration(networkConfiguration: SpaceModelNetworkConfiguration): SpaceModelProvider {
        this['network_configuration'] = networkConfiguration;
        return this;
    }
    public set networkConfiguration(networkConfiguration: SpaceModelNetworkConfiguration  | undefined) {
        this['network_configuration'] = networkConfiguration;
    }
    public get networkConfiguration(): SpaceModelNetworkConfiguration | undefined {
        return this['network_configuration'];
    }
}