import { CoreModelBaseInfo } from './CoreModelBaseInfo';


export class CreateCustomModelProviderModelResponseBody {
    public model?: string;
    private 'model_service_name'?: string;
    public type?: Array<CreateCustomModelProviderModelResponseBodyTypeEnum> | Array<string>;
    public protocol?: CreateCustomModelProviderModelResponseBodyProtocolEnum | string;
    public description?: string;
    public id?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor() { 
    }
    public withModel(model: string): CreateCustomModelProviderModelResponseBody {
        this['model'] = model;
        return this;
    }
    public withModelServiceName(modelServiceName: string): CreateCustomModelProviderModelResponseBody {
        this['model_service_name'] = modelServiceName;
        return this;
    }
    public set modelServiceName(modelServiceName: string  | undefined) {
        this['model_service_name'] = modelServiceName;
    }
    public get modelServiceName(): string | undefined {
        return this['model_service_name'];
    }
    public withType(type: Array<CreateCustomModelProviderModelResponseBodyTypeEnum> | Array<string>): CreateCustomModelProviderModelResponseBody {
        this['type'] = type;
        return this;
    }
    public withProtocol(protocol: CreateCustomModelProviderModelResponseBodyProtocolEnum | string): CreateCustomModelProviderModelResponseBody {
        this['protocol'] = protocol;
        return this;
    }
    public withDescription(description: string): CreateCustomModelProviderModelResponseBody {
        this['description'] = description;
        return this;
    }
    public withId(id: string): CreateCustomModelProviderModelResponseBody {
        this['id'] = id;
        return this;
    }
    public withCreatedAt(createdAt: Date): CreateCustomModelProviderModelResponseBody {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CreateCustomModelProviderModelResponseBody {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCustomModelProviderModelResponseBodyTypeEnum {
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
export enum CreateCustomModelProviderModelResponseBodyProtocolEnum {
    OPENAI = 'openai',
    ANTHROPIC = 'anthropic',
    MAAS_V1 = 'maas_v1'
}
