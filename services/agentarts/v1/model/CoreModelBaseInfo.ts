

export class CoreModelBaseInfo {
    public model?: string;
    private 'model_service_name'?: string;
    public type?: Array<CoreModelBaseInfoTypeEnum> | Array<string>;
    public protocol?: CoreModelBaseInfoProtocolEnum | string;
    public description?: string;
    public constructor() { 
    }
    public withModel(model: string): CoreModelBaseInfo {
        this['model'] = model;
        return this;
    }
    public withModelServiceName(modelServiceName: string): CoreModelBaseInfo {
        this['model_service_name'] = modelServiceName;
        return this;
    }
    public set modelServiceName(modelServiceName: string  | undefined) {
        this['model_service_name'] = modelServiceName;
    }
    public get modelServiceName(): string | undefined {
        return this['model_service_name'];
    }
    public withType(type: Array<CoreModelBaseInfoTypeEnum> | Array<string>): CoreModelBaseInfo {
        this['type'] = type;
        return this;
    }
    public withProtocol(protocol: CoreModelBaseInfoProtocolEnum | string): CoreModelBaseInfo {
        this['protocol'] = protocol;
        return this;
    }
    public withDescription(description: string): CoreModelBaseInfo {
        this['description'] = description;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreModelBaseInfoTypeEnum {
    COMPLETIONS = 'completions',
    RESPONSES = 'responses',
    EMBEDDINGS = 'embeddings',
    RERANK = 'rerank',
    MESSAGES = 'messages',
    REALTIME = 'realtime',
    TOKEN_COUNT = 'token_count'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreModelBaseInfoProtocolEnum {
    OPENAI = 'openai',
    ANTHROPIC = 'anthropic',
    MAAS_V1 = 'maas_v1'
}
