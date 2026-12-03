import { CoreModelBaseInfo } from './CoreModelBaseInfo';


export class CreateCustomModelProviderModelRequestBody {
    public model?: string;
    private 'model_service_name'?: string;
    public type?: Array<CreateCustomModelProviderModelRequestBodyTypeEnum> | Array<string>;
    public protocol?: CreateCustomModelProviderModelRequestBodyProtocolEnum | string;
    public description?: string;
    public constructor(model?: string, modelServiceName?: string, type?: Array<string>, protocol?: string) { 
        this['model'] = model;
        this['model_service_name'] = modelServiceName;
        this['type'] = type;
        this['protocol'] = protocol;
    }
    public withModel(model: string): CreateCustomModelProviderModelRequestBody {
        this['model'] = model;
        return this;
    }
    public withModelServiceName(modelServiceName: string): CreateCustomModelProviderModelRequestBody {
        this['model_service_name'] = modelServiceName;
        return this;
    }
    public set modelServiceName(modelServiceName: string  | undefined) {
        this['model_service_name'] = modelServiceName;
    }
    public get modelServiceName(): string | undefined {
        return this['model_service_name'];
    }
    public withType(type: Array<CreateCustomModelProviderModelRequestBodyTypeEnum> | Array<string>): CreateCustomModelProviderModelRequestBody {
        this['type'] = type;
        return this;
    }
    public withProtocol(protocol: CreateCustomModelProviderModelRequestBodyProtocolEnum | string): CreateCustomModelProviderModelRequestBody {
        this['protocol'] = protocol;
        return this;
    }
    public withDescription(description: string): CreateCustomModelProviderModelRequestBody {
        this['description'] = description;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCustomModelProviderModelRequestBodyTypeEnum {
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
export enum CreateCustomModelProviderModelRequestBodyProtocolEnum {
    OPENAI = 'openai',
    ANTHROPIC = 'anthropic',
    MAAS_V1 = 'maas_v1'
}
