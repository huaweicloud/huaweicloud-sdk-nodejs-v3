import { ModelConfiguration } from './ModelConfiguration';


export class UpdateSpaceModelConfiguration {
    private 'agency_name'?: string;
    public llm?: ModelConfiguration;
    public rerank?: ModelConfiguration;
    public constructor() { 
    }
    public withAgencyName(agencyName: string): UpdateSpaceModelConfiguration {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withLlm(llm: ModelConfiguration): UpdateSpaceModelConfiguration {
        this['llm'] = llm;
        return this;
    }
    public withRerank(rerank: ModelConfiguration): UpdateSpaceModelConfiguration {
        this['rerank'] = rerank;
        return this;
    }
}