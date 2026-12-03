

export class Model {
    private 'max_tokens_top'?: number;
    private 'max_tokens_bottom'?: number;
    private 'model_id'?: string;
    private 'model_name'?: string;
    private 'temperature_top'?: string;
    private 'temperature_bottom'?: string;
    private 'top_p_top'?: string;
    private 'top_p_bottom'?: string;
    private 'supported_scenes'?: Array<ModelSupportedScenesEnum> | Array<string>;
    public constructor() { 
    }
    public withMaxTokensTop(maxTokensTop: number): Model {
        this['max_tokens_top'] = maxTokensTop;
        return this;
    }
    public set maxTokensTop(maxTokensTop: number  | undefined) {
        this['max_tokens_top'] = maxTokensTop;
    }
    public get maxTokensTop(): number | undefined {
        return this['max_tokens_top'];
    }
    public withMaxTokensBottom(maxTokensBottom: number): Model {
        this['max_tokens_bottom'] = maxTokensBottom;
        return this;
    }
    public set maxTokensBottom(maxTokensBottom: number  | undefined) {
        this['max_tokens_bottom'] = maxTokensBottom;
    }
    public get maxTokensBottom(): number | undefined {
        return this['max_tokens_bottom'];
    }
    public withModelId(modelId: string): Model {
        this['model_id'] = modelId;
        return this;
    }
    public set modelId(modelId: string  | undefined) {
        this['model_id'] = modelId;
    }
    public get modelId(): string | undefined {
        return this['model_id'];
    }
    public withModelName(modelName: string): Model {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
    public withTemperatureTop(temperatureTop: string): Model {
        this['temperature_top'] = temperatureTop;
        return this;
    }
    public set temperatureTop(temperatureTop: string  | undefined) {
        this['temperature_top'] = temperatureTop;
    }
    public get temperatureTop(): string | undefined {
        return this['temperature_top'];
    }
    public withTemperatureBottom(temperatureBottom: string): Model {
        this['temperature_bottom'] = temperatureBottom;
        return this;
    }
    public set temperatureBottom(temperatureBottom: string  | undefined) {
        this['temperature_bottom'] = temperatureBottom;
    }
    public get temperatureBottom(): string | undefined {
        return this['temperature_bottom'];
    }
    public withTopPTop(topPTop: string): Model {
        this['top_p_top'] = topPTop;
        return this;
    }
    public set topPTop(topPTop: string  | undefined) {
        this['top_p_top'] = topPTop;
    }
    public get topPTop(): string | undefined {
        return this['top_p_top'];
    }
    public withTopPBottom(topPBottom: string): Model {
        this['top_p_bottom'] = topPBottom;
        return this;
    }
    public set topPBottom(topPBottom: string  | undefined) {
        this['top_p_bottom'] = topPBottom;
    }
    public get topPBottom(): string | undefined {
        return this['top_p_bottom'];
    }
    public withSupportedScenes(supportedScenes: Array<ModelSupportedScenesEnum> | Array<string>): Model {
        this['supported_scenes'] = supportedScenes;
        return this;
    }
    public set supportedScenes(supportedScenes: Array<ModelSupportedScenesEnum> | Array<string>  | undefined) {
        this['supported_scenes'] = supportedScenes;
    }
    public get supportedScenes(): Array<ModelSupportedScenesEnum> | Array<string> | undefined {
        return this['supported_scenes'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ModelSupportedScenesEnum {
    EVALUATORS = 'evaluators',
    DATASETS_SYNTHESIS = 'datasets-synthesis'
}
