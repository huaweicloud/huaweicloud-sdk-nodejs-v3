import { CoreSpaceTag } from './CoreSpaceTag';
import { CreateCoreSpaceMemoryStrategyRequestBody } from './CreateCoreSpaceMemoryStrategyRequestBody';
import { CreateCoreSpaceNetworkRequestBody } from './CreateCoreSpaceNetworkRequestBody';
import { EncryptionConfig } from './EncryptionConfig';
import { SpaceModelConfiguration } from './SpaceModelConfiguration';


export class CreateCoreSpaceRequestBody {
    public name?: string;
    public description?: string;
    private 'api_key_id'?: string;
    private 'auth_type'?: CreateCoreSpaceRequestBodyAuthTypeEnum | string;
    private 'message_ttl_hours'?: number;
    private 'memory_extract_idle_seconds'?: number;
    private 'memory_extract_max_tokens'?: number;
    private 'memory_extract_max_messages'?: number;
    public tags?: Array<CoreSpaceTag>;
    private 'memory_strategies_builtin'?: Array<CreateCoreSpaceRequestBodyMemoryStrategiesBuiltinEnum> | Array<string>;
    private 'memory_strategies_customized'?: Array<CreateCoreSpaceMemoryStrategyRequestBody>;
    private 'network_access'?: CreateCoreSpaceNetworkRequestBody;
    private 'encryption_config'?: EncryptionConfig;
    private 'model_configuration'?: SpaceModelConfiguration;
    public constructor(name?: string, apiKeyId?: string, messageTtlHours?: number, networkAccess?: CreateCoreSpaceNetworkRequestBody) { 
        this['name'] = name;
        this['api_key_id'] = apiKeyId;
        this['message_ttl_hours'] = messageTtlHours;
        this['network_access'] = networkAccess;
    }
    public withName(name: string): CreateCoreSpaceRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCoreSpaceRequestBody {
        this['description'] = description;
        return this;
    }
    public withApiKeyId(apiKeyId: string): CreateCoreSpaceRequestBody {
        this['api_key_id'] = apiKeyId;
        return this;
    }
    public set apiKeyId(apiKeyId: string  | undefined) {
        this['api_key_id'] = apiKeyId;
    }
    public get apiKeyId(): string | undefined {
        return this['api_key_id'];
    }
    public withAuthType(authType: CreateCoreSpaceRequestBodyAuthTypeEnum | string): CreateCoreSpaceRequestBody {
        this['auth_type'] = authType;
        return this;
    }
    public set authType(authType: CreateCoreSpaceRequestBodyAuthTypeEnum | string  | undefined) {
        this['auth_type'] = authType;
    }
    public get authType(): CreateCoreSpaceRequestBodyAuthTypeEnum | string | undefined {
        return this['auth_type'];
    }
    public withMessageTtlHours(messageTtlHours: number): CreateCoreSpaceRequestBody {
        this['message_ttl_hours'] = messageTtlHours;
        return this;
    }
    public set messageTtlHours(messageTtlHours: number  | undefined) {
        this['message_ttl_hours'] = messageTtlHours;
    }
    public get messageTtlHours(): number | undefined {
        return this['message_ttl_hours'];
    }
    public withMemoryExtractIdleSeconds(memoryExtractIdleSeconds: number): CreateCoreSpaceRequestBody {
        this['memory_extract_idle_seconds'] = memoryExtractIdleSeconds;
        return this;
    }
    public set memoryExtractIdleSeconds(memoryExtractIdleSeconds: number  | undefined) {
        this['memory_extract_idle_seconds'] = memoryExtractIdleSeconds;
    }
    public get memoryExtractIdleSeconds(): number | undefined {
        return this['memory_extract_idle_seconds'];
    }
    public withMemoryExtractMaxTokens(memoryExtractMaxTokens: number): CreateCoreSpaceRequestBody {
        this['memory_extract_max_tokens'] = memoryExtractMaxTokens;
        return this;
    }
    public set memoryExtractMaxTokens(memoryExtractMaxTokens: number  | undefined) {
        this['memory_extract_max_tokens'] = memoryExtractMaxTokens;
    }
    public get memoryExtractMaxTokens(): number | undefined {
        return this['memory_extract_max_tokens'];
    }
    public withMemoryExtractMaxMessages(memoryExtractMaxMessages: number): CreateCoreSpaceRequestBody {
        this['memory_extract_max_messages'] = memoryExtractMaxMessages;
        return this;
    }
    public set memoryExtractMaxMessages(memoryExtractMaxMessages: number  | undefined) {
        this['memory_extract_max_messages'] = memoryExtractMaxMessages;
    }
    public get memoryExtractMaxMessages(): number | undefined {
        return this['memory_extract_max_messages'];
    }
    public withTags(tags: Array<CoreSpaceTag>): CreateCoreSpaceRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMemoryStrategiesBuiltin(memoryStrategiesBuiltin: Array<CreateCoreSpaceRequestBodyMemoryStrategiesBuiltinEnum> | Array<string>): CreateCoreSpaceRequestBody {
        this['memory_strategies_builtin'] = memoryStrategiesBuiltin;
        return this;
    }
    public set memoryStrategiesBuiltin(memoryStrategiesBuiltin: Array<CreateCoreSpaceRequestBodyMemoryStrategiesBuiltinEnum> | Array<string>  | undefined) {
        this['memory_strategies_builtin'] = memoryStrategiesBuiltin;
    }
    public get memoryStrategiesBuiltin(): Array<CreateCoreSpaceRequestBodyMemoryStrategiesBuiltinEnum> | Array<string> | undefined {
        return this['memory_strategies_builtin'];
    }
    public withMemoryStrategiesCustomized(memoryStrategiesCustomized: Array<CreateCoreSpaceMemoryStrategyRequestBody>): CreateCoreSpaceRequestBody {
        this['memory_strategies_customized'] = memoryStrategiesCustomized;
        return this;
    }
    public set memoryStrategiesCustomized(memoryStrategiesCustomized: Array<CreateCoreSpaceMemoryStrategyRequestBody>  | undefined) {
        this['memory_strategies_customized'] = memoryStrategiesCustomized;
    }
    public get memoryStrategiesCustomized(): Array<CreateCoreSpaceMemoryStrategyRequestBody> | undefined {
        return this['memory_strategies_customized'];
    }
    public withNetworkAccess(networkAccess: CreateCoreSpaceNetworkRequestBody): CreateCoreSpaceRequestBody {
        this['network_access'] = networkAccess;
        return this;
    }
    public set networkAccess(networkAccess: CreateCoreSpaceNetworkRequestBody  | undefined) {
        this['network_access'] = networkAccess;
    }
    public get networkAccess(): CreateCoreSpaceNetworkRequestBody | undefined {
        return this['network_access'];
    }
    public withEncryptionConfig(encryptionConfig: EncryptionConfig): CreateCoreSpaceRequestBody {
        this['encryption_config'] = encryptionConfig;
        return this;
    }
    public set encryptionConfig(encryptionConfig: EncryptionConfig  | undefined) {
        this['encryption_config'] = encryptionConfig;
    }
    public get encryptionConfig(): EncryptionConfig | undefined {
        return this['encryption_config'];
    }
    public withModelConfiguration(modelConfiguration: SpaceModelConfiguration): CreateCoreSpaceRequestBody {
        this['model_configuration'] = modelConfiguration;
        return this;
    }
    public set modelConfiguration(modelConfiguration: SpaceModelConfiguration  | undefined) {
        this['model_configuration'] = modelConfiguration;
    }
    public get modelConfiguration(): SpaceModelConfiguration | undefined {
        return this['model_configuration'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCoreSpaceRequestBodyAuthTypeEnum {
    IAM = 'iam',
    API_KEY = 'api_key'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateCoreSpaceRequestBodyMemoryStrategiesBuiltinEnum {
    SEMANTIC = 'semantic',
    SUMMARY = 'summary',
    USER_PREFERENCE = 'user_preference',
    EPISODIC = 'episodic',
    PROCEDURAL = 'procedural'
}
