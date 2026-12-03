import { CoreModelBaseInfo } from './CoreModelBaseInfo';


export class UpdateCustomModelProviderModelRequestBody {
    public model?: string;
    private 'model_service_name'?: string;
    public type?: Array<UpdateCustomModelProviderModelRequestBodyTypeEnum> | Array<string>;
    public protocol?: UpdateCustomModelProviderModelRequestBodyProtocolEnum | string;
    public description?: string;
    public constructor() { 
    }
    public withModel(model: string): UpdateCustomModelProviderModelRequestBody {
        this['model'] = model;
        return this;
    }
    public withModelServiceName(modelServiceName: string): UpdateCustomModelProviderModelRequestBody {
        this['model_service_name'] = modelServiceName;
        return this;
    }
    public set modelServiceName(modelServiceName: string  | undefined) {
        this['model_service_name'] = modelServiceName;
    }
    public get modelServiceName(): string | undefined {
        return this['model_service_name'];
    }
    public withType(type: Array<UpdateCustomModelProviderModelRequestBodyTypeEnum> | Array<string>): UpdateCustomModelProviderModelRequestBody {
        this['type'] = type;
        return this;
    }
    public withProtocol(protocol: UpdateCustomModelProviderModelRequestBodyProtocolEnum | string): UpdateCustomModelProviderModelRequestBody {
        this['protocol'] = protocol;
        return this;
    }
    public withDescription(description: string): UpdateCustomModelProviderModelRequestBody {
        this['description'] = description;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateCustomModelProviderModelRequestBodyTypeEnum {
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
export enum UpdateCustomModelProviderModelRequestBodyProtocolEnum {
    OPENAI = 'openai',
    ANTHROPIC = 'anthropic',
    MAAS_V1 = 'maas_v1'
}
