import { CoreGatewayTargetInferenceModelEntry } from './CoreGatewayTargetInferenceModelEntry';


export class CoreGatewayTargetInferenceOperationConfiguration {
    public path?: string;
    private 'provider_path'?: string;
    public models?: Array<CoreGatewayTargetInferenceModelEntry>;
    public constructor(path?: string, models?: Array<CoreGatewayTargetInferenceModelEntry>) { 
        this['path'] = path;
        this['models'] = models;
    }
    public withPath(path: string): CoreGatewayTargetInferenceOperationConfiguration {
        this['path'] = path;
        return this;
    }
    public withProviderPath(providerPath: string): CoreGatewayTargetInferenceOperationConfiguration {
        this['provider_path'] = providerPath;
        return this;
    }
    public set providerPath(providerPath: string  | undefined) {
        this['provider_path'] = providerPath;
    }
    public get providerPath(): string | undefined {
        return this['provider_path'];
    }
    public withModels(models: Array<CoreGatewayTargetInferenceModelEntry>): CoreGatewayTargetInferenceOperationConfiguration {
        this['models'] = models;
        return this;
    }
}