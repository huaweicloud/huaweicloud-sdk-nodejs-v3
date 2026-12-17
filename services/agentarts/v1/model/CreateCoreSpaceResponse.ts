import { CoreSpace } from './CoreSpace';
import { CoreSpaceBuiltinMemoryStrategy } from './CoreSpaceBuiltinMemoryStrategy';
import { CoreSpaceMemoryStrategy } from './CoreSpaceMemoryStrategy';
import { CoreSpaceNetwork } from './CoreSpaceNetwork';
import { CoreSpaceTag } from './CoreSpaceTag';
import { EncryptionConfig } from './EncryptionConfig';
import { ShowCoreSpaceApiKeyResponseBody } from './ShowCoreSpaceApiKeyResponseBody';
import { SpaceModelConfigurationResponse } from './SpaceModelConfigurationResponse';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCoreSpaceResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    public description?: string;
    private 'message_ttl_hours'?: number;
    private 'memory_extract_enabled'?: boolean;
    private 'memory_extract_idle_seconds'?: number;
    private 'memory_extract_max_tokens'?: number;
    private 'memory_extract_max_messages'?: number;
    private 'memory_strategies_builtin'?: Array<CoreSpaceBuiltinMemoryStrategy>;
    private 'memory_strategies_customized'?: Array<CoreSpaceMemoryStrategy>;
    private 'vpc_id'?: string;
    private 'subnet_id'?: string;
    private 'private_access'?: CoreSpaceNetwork;
    private 'public_access'?: CoreSpaceNetwork;
    private 'api_key'?: ShowCoreSpaceApiKeyResponseBody;
    private 'auth_type'?: CreateCoreSpaceResponseAuthTypeEnum | string;
    private 'api_key_expire_at'?: Date;
    private 'encryption_config'?: EncryptionConfig;
    private 'model_configuration'?: SpaceModelConfigurationResponse;
    public tags?: Array<CoreSpaceTag>;
    public status?: CreateCoreSpaceResponseStatusEnum | string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor(id?: string, name?: string, messageTtlHours?: number, tags?: Array<CoreSpaceTag>, status?: string, createdAt?: Date, updatedAt?: Date) { 
        super();
        this['id'] = id;
        this['name'] = name;
        this['message_ttl_hours'] = messageTtlHours;
        this['tags'] = tags;
        this['status'] = status;
        this['created_at'] = createdAt;
        this['updated_at'] = updatedAt;
    }
    public withId(id: string): CreateCoreSpaceResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): CreateCoreSpaceResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCoreSpaceResponse {
        this['description'] = description;
        return this;
    }
    public withMessageTtlHours(messageTtlHours: number): CreateCoreSpaceResponse {
        this['message_ttl_hours'] = messageTtlHours;
        return this;
    }
    public set messageTtlHours(messageTtlHours: number  | undefined) {
        this['message_ttl_hours'] = messageTtlHours;
    }
    public get messageTtlHours(): number | undefined {
        return this['message_ttl_hours'];
    }
    public withMemoryExtractEnabled(memoryExtractEnabled: boolean): CreateCoreSpaceResponse {
        this['memory_extract_enabled'] = memoryExtractEnabled;
        return this;
    }
    public set memoryExtractEnabled(memoryExtractEnabled: boolean  | undefined) {
        this['memory_extract_enabled'] = memoryExtractEnabled;
    }
    public get memoryExtractEnabled(): boolean | undefined {
        return this['memory_extract_enabled'];
    }
    public withMemoryExtractIdleSeconds(memoryExtractIdleSeconds: number): CreateCoreSpaceResponse {
        this['memory_extract_idle_seconds'] = memoryExtractIdleSeconds;
        return this;
    }
    public set memoryExtractIdleSeconds(memoryExtractIdleSeconds: number  | undefined) {
        this['memory_extract_idle_seconds'] = memoryExtractIdleSeconds;
    }
    public get memoryExtractIdleSeconds(): number | undefined {
        return this['memory_extract_idle_seconds'];
    }
    public withMemoryExtractMaxTokens(memoryExtractMaxTokens: number): CreateCoreSpaceResponse {
        this['memory_extract_max_tokens'] = memoryExtractMaxTokens;
        return this;
    }
    public set memoryExtractMaxTokens(memoryExtractMaxTokens: number  | undefined) {
        this['memory_extract_max_tokens'] = memoryExtractMaxTokens;
    }
    public get memoryExtractMaxTokens(): number | undefined {
        return this['memory_extract_max_tokens'];
    }
    public withMemoryExtractMaxMessages(memoryExtractMaxMessages: number): CreateCoreSpaceResponse {
        this['memory_extract_max_messages'] = memoryExtractMaxMessages;
        return this;
    }
    public set memoryExtractMaxMessages(memoryExtractMaxMessages: number  | undefined) {
        this['memory_extract_max_messages'] = memoryExtractMaxMessages;
    }
    public get memoryExtractMaxMessages(): number | undefined {
        return this['memory_extract_max_messages'];
    }
    public withMemoryStrategiesBuiltin(memoryStrategiesBuiltin: Array<CoreSpaceBuiltinMemoryStrategy>): CreateCoreSpaceResponse {
        this['memory_strategies_builtin'] = memoryStrategiesBuiltin;
        return this;
    }
    public set memoryStrategiesBuiltin(memoryStrategiesBuiltin: Array<CoreSpaceBuiltinMemoryStrategy>  | undefined) {
        this['memory_strategies_builtin'] = memoryStrategiesBuiltin;
    }
    public get memoryStrategiesBuiltin(): Array<CoreSpaceBuiltinMemoryStrategy> | undefined {
        return this['memory_strategies_builtin'];
    }
    public withMemoryStrategiesCustomized(memoryStrategiesCustomized: Array<CoreSpaceMemoryStrategy>): CreateCoreSpaceResponse {
        this['memory_strategies_customized'] = memoryStrategiesCustomized;
        return this;
    }
    public set memoryStrategiesCustomized(memoryStrategiesCustomized: Array<CoreSpaceMemoryStrategy>  | undefined) {
        this['memory_strategies_customized'] = memoryStrategiesCustomized;
    }
    public get memoryStrategiesCustomized(): Array<CoreSpaceMemoryStrategy> | undefined {
        return this['memory_strategies_customized'];
    }
    public withVpcId(vpcId: string): CreateCoreSpaceResponse {
        this['vpc_id'] = vpcId;
        return this;
    }
    public set vpcId(vpcId: string  | undefined) {
        this['vpc_id'] = vpcId;
    }
    public get vpcId(): string | undefined {
        return this['vpc_id'];
    }
    public withSubnetId(subnetId: string): CreateCoreSpaceResponse {
        this['subnet_id'] = subnetId;
        return this;
    }
    public set subnetId(subnetId: string  | undefined) {
        this['subnet_id'] = subnetId;
    }
    public get subnetId(): string | undefined {
        return this['subnet_id'];
    }
    public withPrivateAccess(privateAccess: CoreSpaceNetwork): CreateCoreSpaceResponse {
        this['private_access'] = privateAccess;
        return this;
    }
    public set privateAccess(privateAccess: CoreSpaceNetwork  | undefined) {
        this['private_access'] = privateAccess;
    }
    public get privateAccess(): CoreSpaceNetwork | undefined {
        return this['private_access'];
    }
    public withPublicAccess(publicAccess: CoreSpaceNetwork): CreateCoreSpaceResponse {
        this['public_access'] = publicAccess;
        return this;
    }
    public set publicAccess(publicAccess: CoreSpaceNetwork  | undefined) {
        this['public_access'] = publicAccess;
    }
    public get publicAccess(): CoreSpaceNetwork | undefined {
        return this['public_access'];
    }
    public withApiKey(apiKey: ShowCoreSpaceApiKeyResponseBody): CreateCoreSpaceResponse {
        this['api_key'] = apiKey;
        return this;
    }
    public set apiKey(apiKey: ShowCoreSpaceApiKeyResponseBody  | undefined) {
        this['api_key'] = apiKey;
    }
    public get apiKey(): ShowCoreSpaceApiKeyResponseBody | undefined {
        return this['api_key'];
    }
    public withAuthType(authType: CreateCoreSpaceResponseAuthTypeEnum | string): CreateCoreSpaceResponse {
        this['auth_type'] = authType;
        return this;
    }
    public set authType(authType: CreateCoreSpaceResponseAuthTypeEnum | string  | undefined) {
        this['auth_type'] = authType;
    }
    public get authType(): CreateCoreSpaceResponseAuthTypeEnum | string | undefined {
        return this['auth_type'];
    }
    public withApiKeyExpireAt(apiKeyExpireAt: Date): CreateCoreSpaceResponse {
        this['api_key_expire_at'] = apiKeyExpireAt;
        return this;
    }
    public set apiKeyExpireAt(apiKeyExpireAt: Date  | undefined) {
        this['api_key_expire_at'] = apiKeyExpireAt;
    }
    public get apiKeyExpireAt(): Date | undefined {
        return this['api_key_expire_at'];
    }
    public withEncryptionConfig(encryptionConfig: EncryptionConfig): CreateCoreSpaceResponse {
        this['encryption_config'] = encryptionConfig;
        return this;
    }
    public set encryptionConfig(encryptionConfig: EncryptionConfig  | undefined) {
        this['encryption_config'] = encryptionConfig;
    }
    public get encryptionConfig(): EncryptionConfig | undefined {
        return this['encryption_config'];
    }
    public withModelConfiguration(modelConfiguration: SpaceModelConfigurationResponse): CreateCoreSpaceResponse {
        this['model_configuration'] = modelConfiguration;
        return this;
    }
    public set modelConfiguration(modelConfiguration: SpaceModelConfigurationResponse  | undefined) {
        this['model_configuration'] = modelConfiguration;
    }
    public get modelConfiguration(): SpaceModelConfigurationResponse | undefined {
        return this['model_configuration'];
    }
    public withTags(tags: Array<CoreSpaceTag>): CreateCoreSpaceResponse {
        this['tags'] = tags;
        return this;
    }
    public withStatus(status: CreateCoreSpaceResponseStatusEnum | string): CreateCoreSpaceResponse {
        this['status'] = status;
        return this;
    }
    public withCreatedAt(createdAt: Date): CreateCoreSpaceResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CreateCoreSpaceResponse {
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
export enum CreateCoreSpaceResponseAuthTypeEnum {
    IAM = 'iam',
    API_KEY = 'api_key'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateCoreSpaceResponseStatusEnum {
    CREATING = 'creating',
    RUNNING = 'running',
    DELETED = 'deleted',
    CREATE_FAILED = 'create_failed'
}
