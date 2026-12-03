import { CoreModelBaseInfo } from './CoreModelBaseInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCustomModelProviderModelResponse extends SdkResponse {
    public model?: string;
    private 'model_service_name'?: string;
    public type?: Array<CreateCustomModelProviderModelResponseTypeEnum> | Array<string>;
    public protocol?: CreateCustomModelProviderModelResponseProtocolEnum | string;
    public description?: string;
    public id?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor() { 
        super();
    }
    public withModel(model: string): CreateCustomModelProviderModelResponse {
        this['model'] = model;
        return this;
    }
    public withModelServiceName(modelServiceName: string): CreateCustomModelProviderModelResponse {
        this['model_service_name'] = modelServiceName;
        return this;
    }
    public set modelServiceName(modelServiceName: string  | undefined) {
        this['model_service_name'] = modelServiceName;
    }
    public get modelServiceName(): string | undefined {
        return this['model_service_name'];
    }
    public withType(type: Array<CreateCustomModelProviderModelResponseTypeEnum> | Array<string>): CreateCustomModelProviderModelResponse {
        this['type'] = type;
        return this;
    }
    public withProtocol(protocol: CreateCustomModelProviderModelResponseProtocolEnum | string): CreateCustomModelProviderModelResponse {
        this['protocol'] = protocol;
        return this;
    }
    public withDescription(description: string): CreateCustomModelProviderModelResponse {
        this['description'] = description;
        return this;
    }
    public withId(id: string): CreateCustomModelProviderModelResponse {
        this['id'] = id;
        return this;
    }
    public withCreatedAt(createdAt: Date): CreateCustomModelProviderModelResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CreateCustomModelProviderModelResponse {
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
export enum CreateCustomModelProviderModelResponseTypeEnum {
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
export enum CreateCustomModelProviderModelResponseProtocolEnum {
    OPENAI = 'openai',
    ANTHROPIC = 'anthropic',
    MAAS_V1 = 'maas_v1'
}
