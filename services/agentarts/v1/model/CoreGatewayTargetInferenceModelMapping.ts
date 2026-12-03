import { CoreGatewayTargetInferenceProviderPrefix } from './CoreGatewayTargetInferenceProviderPrefix';


export class CoreGatewayTargetInferenceModelMapping {
    private 'provider_prefix'?: CoreGatewayTargetInferenceProviderPrefix;
    public constructor() { 
    }
    public withProviderPrefix(providerPrefix: CoreGatewayTargetInferenceProviderPrefix): CoreGatewayTargetInferenceModelMapping {
        this['provider_prefix'] = providerPrefix;
        return this;
    }
    public set providerPrefix(providerPrefix: CoreGatewayTargetInferenceProviderPrefix  | undefined) {
        this['provider_prefix'] = providerPrefix;
    }
    public get providerPrefix(): CoreGatewayTargetInferenceProviderPrefix | undefined {
        return this['provider_prefix'];
    }
}