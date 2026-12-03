import { ModelConfiguration } from './ModelConfiguration';
import { SpaceModelProvider } from './SpaceModelProvider';


export class SpaceModelConfiguration {
    private 'model_provider'?: SpaceModelProvider;
    private 'agency_name'?: string;
    public llm?: ModelConfiguration;
    public embedding?: ModelConfiguration;
    public rerank?: ModelConfiguration;
    public constructor(modelProvider?: SpaceModelProvider, agencyName?: string, llm?: ModelConfiguration, embedding?: ModelConfiguration, rerank?: ModelConfiguration) { 
        this['model_provider'] = modelProvider;
        this['agency_name'] = agencyName;
        this['llm'] = llm;
        this['embedding'] = embedding;
        this['rerank'] = rerank;
    }
    public withModelProvider(modelProvider: SpaceModelProvider): SpaceModelConfiguration {
        this['model_provider'] = modelProvider;
        return this;
    }
    public set modelProvider(modelProvider: SpaceModelProvider  | undefined) {
        this['model_provider'] = modelProvider;
    }
    public get modelProvider(): SpaceModelProvider | undefined {
        return this['model_provider'];
    }
    public withAgencyName(agencyName: string): SpaceModelConfiguration {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withLlm(llm: ModelConfiguration): SpaceModelConfiguration {
        this['llm'] = llm;
        return this;
    }
    public withEmbedding(embedding: ModelConfiguration): SpaceModelConfiguration {
        this['embedding'] = embedding;
        return this;
    }
    public withRerank(rerank: ModelConfiguration): SpaceModelConfiguration {
        this['rerank'] = rerank;
        return this;
    }
}