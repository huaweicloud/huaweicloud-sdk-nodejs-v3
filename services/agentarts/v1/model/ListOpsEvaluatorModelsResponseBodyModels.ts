

export class ListOpsEvaluatorModelsResponseBodyModels {
    private 'max_tokens_top'?: number;
    private 'max_tokens_bottom'?: number;
    private 'model_id'?: string;
    private 'model_name'?: string;
    private 'temperature_top'?: string;
    private 'temperature_bottom'?: string;
    private 'top_p_top'?: string;
    private 'top_p_bottom'?: string;
    private 'supported_scenes'?: Array<ListOpsEvaluatorModelsResponseBodyModelsSupportedScenesEnum> | Array<string>;
    public constructor(maxTokensTop?: number, maxTokensBottom?: number, modelId?: string, modelName?: string, temperatureTop?: string, temperatureBottom?: string, topPTop?: string, topPBottom?: string, supportedScenes?: Array<string>) { 
        this['max_tokens_top'] = maxTokensTop;
        this['max_tokens_bottom'] = maxTokensBottom;
        this['model_id'] = modelId;
        this['model_name'] = modelName;
        this['temperature_top'] = temperatureTop;
        this['temperature_bottom'] = temperatureBottom;
        this['top_p_top'] = topPTop;
        this['top_p_bottom'] = topPBottom;
        this['supported_scenes'] = supportedScenes;
    }
    public withMaxTokensTop(maxTokensTop: number): ListOpsEvaluatorModelsResponseBodyModels {
        this['max_tokens_top'] = maxTokensTop;
        return this;
    }
    public set maxTokensTop(maxTokensTop: number  | undefined) {
        this['max_tokens_top'] = maxTokensTop;
    }
    public get maxTokensTop(): number | undefined {
        return this['max_tokens_top'];
    }
    public withMaxTokensBottom(maxTokensBottom: number): ListOpsEvaluatorModelsResponseBodyModels {
        this['max_tokens_bottom'] = maxTokensBottom;
        return this;
    }
    public set maxTokensBottom(maxTokensBottom: number  | undefined) {
        this['max_tokens_bottom'] = maxTokensBottom;
    }
    public get maxTokensBottom(): number | undefined {
        return this['max_tokens_bottom'];
    }
    public withModelId(modelId: string): ListOpsEvaluatorModelsResponseBodyModels {
        this['model_id'] = modelId;
        return this;
    }
    public set modelId(modelId: string  | undefined) {
        this['model_id'] = modelId;
    }
    public get modelId(): string | undefined {
        return this['model_id'];
    }
    public withModelName(modelName: string): ListOpsEvaluatorModelsResponseBodyModels {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
    public withTemperatureTop(temperatureTop: string): ListOpsEvaluatorModelsResponseBodyModels {
        this['temperature_top'] = temperatureTop;
        return this;
    }
    public set temperatureTop(temperatureTop: string  | undefined) {
        this['temperature_top'] = temperatureTop;
    }
    public get temperatureTop(): string | undefined {
        return this['temperature_top'];
    }
    public withTemperatureBottom(temperatureBottom: string): ListOpsEvaluatorModelsResponseBodyModels {
        this['temperature_bottom'] = temperatureBottom;
        return this;
    }
    public set temperatureBottom(temperatureBottom: string  | undefined) {
        this['temperature_bottom'] = temperatureBottom;
    }
    public get temperatureBottom(): string | undefined {
        return this['temperature_bottom'];
    }
    public withTopPTop(topPTop: string): ListOpsEvaluatorModelsResponseBodyModels {
        this['top_p_top'] = topPTop;
        return this;
    }
    public set topPTop(topPTop: string  | undefined) {
        this['top_p_top'] = topPTop;
    }
    public get topPTop(): string | undefined {
        return this['top_p_top'];
    }
    public withTopPBottom(topPBottom: string): ListOpsEvaluatorModelsResponseBodyModels {
        this['top_p_bottom'] = topPBottom;
        return this;
    }
    public set topPBottom(topPBottom: string  | undefined) {
        this['top_p_bottom'] = topPBottom;
    }
    public get topPBottom(): string | undefined {
        return this['top_p_bottom'];
    }
    public withSupportedScenes(supportedScenes: Array<ListOpsEvaluatorModelsResponseBodyModelsSupportedScenesEnum> | Array<string>): ListOpsEvaluatorModelsResponseBodyModels {
        this['supported_scenes'] = supportedScenes;
        return this;
    }
    public set supportedScenes(supportedScenes: Array<ListOpsEvaluatorModelsResponseBodyModelsSupportedScenesEnum> | Array<string>  | undefined) {
        this['supported_scenes'] = supportedScenes;
    }
    public get supportedScenes(): Array<ListOpsEvaluatorModelsResponseBodyModelsSupportedScenesEnum> | Array<string> | undefined {
        return this['supported_scenes'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListOpsEvaluatorModelsResponseBodyModelsSupportedScenesEnum {
    EVALUATORS = 'evaluators',
    DATASETS_SYNTHESIS = 'datasets-synthesis'
}
