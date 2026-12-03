import { CoreSpaceTag } from './CoreSpaceTag';
import { UpdateSpaceModelConfiguration } from './UpdateSpaceModelConfiguration';


export class UpdateCoreSpaceRequestBody {
    public name?: string;
    public description?: string;
    private 'message_ttl_hours'?: number;
    private 'memory_extract_enabled'?: boolean;
    private 'auth_type'?: UpdateCoreSpaceRequestBodyAuthTypeEnum | string;
    private 'memory_extract_idle_seconds'?: number;
    private 'memory_extract_max_tokens'?: number;
    private 'memory_extract_max_messages'?: number;
    public tags?: Array<CoreSpaceTag>;
    private 'memory_strategies_builtin'?: Array<UpdateCoreSpaceRequestBodyMemoryStrategiesBuiltinEnum> | Array<string>;
    private 'model_configuration'?: UpdateSpaceModelConfiguration;
    public constructor() { 
    }
    public withName(name: string): UpdateCoreSpaceRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateCoreSpaceRequestBody {
        this['description'] = description;
        return this;
    }
    public withMessageTtlHours(messageTtlHours: number): UpdateCoreSpaceRequestBody {
        this['message_ttl_hours'] = messageTtlHours;
        return this;
    }
    public set messageTtlHours(messageTtlHours: number  | undefined) {
        this['message_ttl_hours'] = messageTtlHours;
    }
    public get messageTtlHours(): number | undefined {
        return this['message_ttl_hours'];
    }
    public withMemoryExtractEnabled(memoryExtractEnabled: boolean): UpdateCoreSpaceRequestBody {
        this['memory_extract_enabled'] = memoryExtractEnabled;
        return this;
    }
    public set memoryExtractEnabled(memoryExtractEnabled: boolean  | undefined) {
        this['memory_extract_enabled'] = memoryExtractEnabled;
    }
    public get memoryExtractEnabled(): boolean | undefined {
        return this['memory_extract_enabled'];
    }
    public withAuthType(authType: UpdateCoreSpaceRequestBodyAuthTypeEnum | string): UpdateCoreSpaceRequestBody {
        this['auth_type'] = authType;
        return this;
    }
    public set authType(authType: UpdateCoreSpaceRequestBodyAuthTypeEnum | string  | undefined) {
        this['auth_type'] = authType;
    }
    public get authType(): UpdateCoreSpaceRequestBodyAuthTypeEnum | string | undefined {
        return this['auth_type'];
    }
    public withMemoryExtractIdleSeconds(memoryExtractIdleSeconds: number): UpdateCoreSpaceRequestBody {
        this['memory_extract_idle_seconds'] = memoryExtractIdleSeconds;
        return this;
    }
    public set memoryExtractIdleSeconds(memoryExtractIdleSeconds: number  | undefined) {
        this['memory_extract_idle_seconds'] = memoryExtractIdleSeconds;
    }
    public get memoryExtractIdleSeconds(): number | undefined {
        return this['memory_extract_idle_seconds'];
    }
    public withMemoryExtractMaxTokens(memoryExtractMaxTokens: number): UpdateCoreSpaceRequestBody {
        this['memory_extract_max_tokens'] = memoryExtractMaxTokens;
        return this;
    }
    public set memoryExtractMaxTokens(memoryExtractMaxTokens: number  | undefined) {
        this['memory_extract_max_tokens'] = memoryExtractMaxTokens;
    }
    public get memoryExtractMaxTokens(): number | undefined {
        return this['memory_extract_max_tokens'];
    }
    public withMemoryExtractMaxMessages(memoryExtractMaxMessages: number): UpdateCoreSpaceRequestBody {
        this['memory_extract_max_messages'] = memoryExtractMaxMessages;
        return this;
    }
    public set memoryExtractMaxMessages(memoryExtractMaxMessages: number  | undefined) {
        this['memory_extract_max_messages'] = memoryExtractMaxMessages;
    }
    public get memoryExtractMaxMessages(): number | undefined {
        return this['memory_extract_max_messages'];
    }
    public withTags(tags: Array<CoreSpaceTag>): UpdateCoreSpaceRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMemoryStrategiesBuiltin(memoryStrategiesBuiltin: Array<UpdateCoreSpaceRequestBodyMemoryStrategiesBuiltinEnum> | Array<string>): UpdateCoreSpaceRequestBody {
        this['memory_strategies_builtin'] = memoryStrategiesBuiltin;
        return this;
    }
    public set memoryStrategiesBuiltin(memoryStrategiesBuiltin: Array<UpdateCoreSpaceRequestBodyMemoryStrategiesBuiltinEnum> | Array<string>  | undefined) {
        this['memory_strategies_builtin'] = memoryStrategiesBuiltin;
    }
    public get memoryStrategiesBuiltin(): Array<UpdateCoreSpaceRequestBodyMemoryStrategiesBuiltinEnum> | Array<string> | undefined {
        return this['memory_strategies_builtin'];
    }
    public withModelConfiguration(modelConfiguration: UpdateSpaceModelConfiguration): UpdateCoreSpaceRequestBody {
        this['model_configuration'] = modelConfiguration;
        return this;
    }
    public set modelConfiguration(modelConfiguration: UpdateSpaceModelConfiguration  | undefined) {
        this['model_configuration'] = modelConfiguration;
    }
    public get modelConfiguration(): UpdateSpaceModelConfiguration | undefined {
        return this['model_configuration'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateCoreSpaceRequestBodyAuthTypeEnum {
    IAM = 'iam'
}
/**
    * @export
    * @enum {string}
    */
export enum UpdateCoreSpaceRequestBodyMemoryStrategiesBuiltinEnum {
    SEMANTIC = 'semantic',
    SUMMARY = 'summary',
    USER_PREFERENCE = 'user_preference',
    EPISODIC = 'episodic',
    PROCEDURAL = 'procedural'
}
