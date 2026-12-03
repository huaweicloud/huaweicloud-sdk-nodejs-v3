import { CreateCustomModelProviderModelResponseBody } from './CreateCustomModelProviderModelResponseBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCustomModelProviderModelResponse extends SdkResponse {
    public model?: string;
    private 'model_service_name'?: string;
    public type?: Array<ShowCustomModelProviderModelResponseTypeEnum> | Array<string>;
    public protocol?: ShowCustomModelProviderModelResponseProtocolEnum | string;
    public description?: string;
    public id?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor() { 
        super();
    }
    public withModel(model: string): ShowCustomModelProviderModelResponse {
        this['model'] = model;
        return this;
    }
    public withModelServiceName(modelServiceName: string): ShowCustomModelProviderModelResponse {
        this['model_service_name'] = modelServiceName;
        return this;
    }
    public set modelServiceName(modelServiceName: string  | undefined) {
        this['model_service_name'] = modelServiceName;
    }
    public get modelServiceName(): string | undefined {
        return this['model_service_name'];
    }
    public withType(type: Array<ShowCustomModelProviderModelResponseTypeEnum> | Array<string>): ShowCustomModelProviderModelResponse {
        this['type'] = type;
        return this;
    }
    public withProtocol(protocol: ShowCustomModelProviderModelResponseProtocolEnum | string): ShowCustomModelProviderModelResponse {
        this['protocol'] = protocol;
        return this;
    }
    public withDescription(description: string): ShowCustomModelProviderModelResponse {
        this['description'] = description;
        return this;
    }
    public withId(id: string): ShowCustomModelProviderModelResponse {
        this['id'] = id;
        return this;
    }
    public withCreatedAt(createdAt: Date): ShowCustomModelProviderModelResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): ShowCustomModelProviderModelResponse {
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
export enum ShowCustomModelProviderModelResponseTypeEnum {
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
export enum ShowCustomModelProviderModelResponseProtocolEnum {
    OPENAI = 'openai',
    ANTHROPIC = 'anthropic',
    MAAS_V1 = 'maas_v1'
}
