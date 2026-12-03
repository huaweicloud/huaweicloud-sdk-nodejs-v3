

export class MemoryRecord {
    public id?: string;
    private 'space_id'?: string;
    private 'strategy_id'?: string;
    private 'strategy_type'?: MemoryRecordStrategyTypeEnum | string;
    private 'actor_id'?: string;
    private 'assistant_id'?: string;
    private 'session_id'?: string;
    public content?: string;
    private 'memory_type'?: MemoryRecordMemoryTypeEnum | string;
    private 'isolation_level'?: MemoryRecordIsolationLevelEnum | string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public meta?: object;
    public constructor(id?: string, spaceId?: string, strategyId?: string, strategyType?: string, content?: string, createdAt?: Date) { 
        this['id'] = id;
        this['space_id'] = spaceId;
        this['strategy_id'] = strategyId;
        this['strategy_type'] = strategyType;
        this['content'] = content;
        this['created_at'] = createdAt;
    }
    public withId(id: string): MemoryRecord {
        this['id'] = id;
        return this;
    }
    public withSpaceId(spaceId: string): MemoryRecord {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withStrategyId(strategyId: string): MemoryRecord {
        this['strategy_id'] = strategyId;
        return this;
    }
    public set strategyId(strategyId: string  | undefined) {
        this['strategy_id'] = strategyId;
    }
    public get strategyId(): string | undefined {
        return this['strategy_id'];
    }
    public withStrategyType(strategyType: MemoryRecordStrategyTypeEnum | string): MemoryRecord {
        this['strategy_type'] = strategyType;
        return this;
    }
    public set strategyType(strategyType: MemoryRecordStrategyTypeEnum | string  | undefined) {
        this['strategy_type'] = strategyType;
    }
    public get strategyType(): MemoryRecordStrategyTypeEnum | string | undefined {
        return this['strategy_type'];
    }
    public withActorId(actorId: string): MemoryRecord {
        this['actor_id'] = actorId;
        return this;
    }
    public set actorId(actorId: string  | undefined) {
        this['actor_id'] = actorId;
    }
    public get actorId(): string | undefined {
        return this['actor_id'];
    }
    public withAssistantId(assistantId: string): MemoryRecord {
        this['assistant_id'] = assistantId;
        return this;
    }
    public set assistantId(assistantId: string  | undefined) {
        this['assistant_id'] = assistantId;
    }
    public get assistantId(): string | undefined {
        return this['assistant_id'];
    }
    public withSessionId(sessionId: string): MemoryRecord {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withContent(content: string): MemoryRecord {
        this['content'] = content;
        return this;
    }
    public withMemoryType(memoryType: MemoryRecordMemoryTypeEnum | string): MemoryRecord {
        this['memory_type'] = memoryType;
        return this;
    }
    public set memoryType(memoryType: MemoryRecordMemoryTypeEnum | string  | undefined) {
        this['memory_type'] = memoryType;
    }
    public get memoryType(): MemoryRecordMemoryTypeEnum | string | undefined {
        return this['memory_type'];
    }
    public withIsolationLevel(isolationLevel: MemoryRecordIsolationLevelEnum | string): MemoryRecord {
        this['isolation_level'] = isolationLevel;
        return this;
    }
    public set isolationLevel(isolationLevel: MemoryRecordIsolationLevelEnum | string  | undefined) {
        this['isolation_level'] = isolationLevel;
    }
    public get isolationLevel(): MemoryRecordIsolationLevelEnum | string | undefined {
        return this['isolation_level'];
    }
    public withCreatedAt(createdAt: Date): MemoryRecord {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): MemoryRecord {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withMeta(meta: object): MemoryRecord {
        this['meta'] = meta;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum MemoryRecordStrategyTypeEnum {
    SEMANTIC = 'semantic',
    SUMMARY = 'summary',
    USER_PREFERENCE = 'user_preference',
    EPISODIC = 'episodic',
    PROCEDURAL = 'procedural'
}
/**
    * @export
    * @enum {string}
    */
export enum MemoryRecordMemoryTypeEnum {
    MEMORY = 'memory',
    EPISODE = 'episode',
    REFLECTION = 'reflection'
}
/**
    * @export
    * @enum {string}
    */
export enum MemoryRecordIsolationLevelEnum {
    ACTOR = 'actor',
    SESSION = 'session'
}
