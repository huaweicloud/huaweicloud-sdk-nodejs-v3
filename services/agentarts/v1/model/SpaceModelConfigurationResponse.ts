import { ModelConfiguration } from './ModelConfiguration';
import { SpaceModelProviderResponse } from './SpaceModelProviderResponse';


export class SpaceModelConfigurationResponse {
    private 'model_provider'?: SpaceModelProviderResponse;
    private 'agency_name'?: string;
    public llm?: ModelConfiguration;
    public embedding?: ModelConfiguration;
    public rerank?: ModelConfiguration;
    public constructor(modelProvider?: SpaceModelProviderResponse, agencyName?: string, llm?: ModelConfiguration, embedding?: ModelConfiguration, rerank?: ModelConfiguration) { 
        this['model_provider'] = modelProvider;
        this['agency_name'] = agencyName;
        this['llm'] = llm;
        this['embedding'] = embedding;
        this['rerank'] = rerank;
    }
    public withModelProvider(modelProvider: SpaceModelProviderResponse): SpaceModelConfigurationResponse {
        this['model_provider'] = modelProvider;
        return this;
    }
    public set modelProvider(modelProvider: SpaceModelProviderResponse  | undefined) {
        this['model_provider'] = modelProvider;
    }
    public get modelProvider(): SpaceModelProviderResponse | undefined {
        return this['model_provider'];
    }
    public withAgencyName(agencyName: string): SpaceModelConfigurationResponse {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withLlm(llm: ModelConfiguration): SpaceModelConfigurationResponse {
        this['llm'] = llm;
        return this;
    }
    public withEmbedding(embedding: ModelConfiguration): SpaceModelConfigurationResponse {
        this['embedding'] = embedding;
        return this;
    }
    public withRerank(rerank: ModelConfiguration): SpaceModelConfigurationResponse {
        this['rerank'] = rerank;
        return this;
    }
}