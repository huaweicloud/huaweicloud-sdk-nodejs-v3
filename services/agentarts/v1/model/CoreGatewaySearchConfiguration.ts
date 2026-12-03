

export class CoreGatewaySearchConfiguration {
    private 'search_type'?: CoreGatewaySearchConfigurationSearchTypeEnum | string;
    private 'top_n'?: number;
    private 'score_threshold'?: string;
    public constructor() { 
    }
    public withSearchType(searchType: CoreGatewaySearchConfigurationSearchTypeEnum | string): CoreGatewaySearchConfiguration {
        this['search_type'] = searchType;
        return this;
    }
    public set searchType(searchType: CoreGatewaySearchConfigurationSearchTypeEnum | string  | undefined) {
        this['search_type'] = searchType;
    }
    public get searchType(): CoreGatewaySearchConfigurationSearchTypeEnum | string | undefined {
        return this['search_type'];
    }
    public withTopN(topN: number): CoreGatewaySearchConfiguration {
        this['top_n'] = topN;
        return this;
    }
    public set topN(topN: number  | undefined) {
        this['top_n'] = topN;
    }
    public get topN(): number | undefined {
        return this['top_n'];
    }
    public withScoreThreshold(scoreThreshold: string): CoreGatewaySearchConfiguration {
        this['score_threshold'] = scoreThreshold;
        return this;
    }
    public set scoreThreshold(scoreThreshold: string  | undefined) {
        this['score_threshold'] = scoreThreshold;
    }
    public get scoreThreshold(): string | undefined {
        return this['score_threshold'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreGatewaySearchConfigurationSearchTypeEnum {
    SEMANTIC = 'semantic'
}
