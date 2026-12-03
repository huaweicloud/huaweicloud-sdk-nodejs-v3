

export class ListCoreSpaceMemoriesRequest {
    private 'space_id'?: string;
    private 'strategy_type'?: ListCoreSpaceMemoriesRequestStrategyTypeEnum | string;
    private 'strategy_id'?: string;
    private 'actor_id'?: string;
    private 'assistant_id'?: string;
    private 'session_id'?: string;
    private 'start_time'?: number;
    private 'end_time'?: number;
    private 'sort_by'?: ListCoreSpaceMemoriesRequestSortByEnum | string;
    private 'sort_order'?: ListCoreSpaceMemoriesRequestSortOrderEnum | string;
    public limit?: number;
    public offset?: number;
    public constructor(spaceId?: string) { 
        this['space_id'] = spaceId;
    }
    public withSpaceId(spaceId: string): ListCoreSpaceMemoriesRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withStrategyType(strategyType: ListCoreSpaceMemoriesRequestStrategyTypeEnum | string): ListCoreSpaceMemoriesRequest {
        this['strategy_type'] = strategyType;
        return this;
    }
    public set strategyType(strategyType: ListCoreSpaceMemoriesRequestStrategyTypeEnum | string  | undefined) {
        this['strategy_type'] = strategyType;
    }
    public get strategyType(): ListCoreSpaceMemoriesRequestStrategyTypeEnum | string | undefined {
        return this['strategy_type'];
    }
    public withStrategyId(strategyId: string): ListCoreSpaceMemoriesRequest {
        this['strategy_id'] = strategyId;
        return this;
    }
    public set strategyId(strategyId: string  | undefined) {
        this['strategy_id'] = strategyId;
    }
    public get strategyId(): string | undefined {
        return this['strategy_id'];
    }
    public withActorId(actorId: string): ListCoreSpaceMemoriesRequest {
        this['actor_id'] = actorId;
        return this;
    }
    public set actorId(actorId: string  | undefined) {
        this['actor_id'] = actorId;
    }
    public get actorId(): string | undefined {
        return this['actor_id'];
    }
    public withAssistantId(assistantId: string): ListCoreSpaceMemoriesRequest {
        this['assistant_id'] = assistantId;
        return this;
    }
    public set assistantId(assistantId: string  | undefined) {
        this['assistant_id'] = assistantId;
    }
    public get assistantId(): string | undefined {
        return this['assistant_id'];
    }
    public withSessionId(sessionId: string): ListCoreSpaceMemoriesRequest {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withStartTime(startTime: number): ListCoreSpaceMemoriesRequest {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: number  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): number | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: number): ListCoreSpaceMemoriesRequest {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: number  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): number | undefined {
        return this['end_time'];
    }
    public withSortBy(sortBy: ListCoreSpaceMemoriesRequestSortByEnum | string): ListCoreSpaceMemoriesRequest {
        this['sort_by'] = sortBy;
        return this;
    }
    public set sortBy(sortBy: ListCoreSpaceMemoriesRequestSortByEnum | string  | undefined) {
        this['sort_by'] = sortBy;
    }
    public get sortBy(): ListCoreSpaceMemoriesRequestSortByEnum | string | undefined {
        return this['sort_by'];
    }
    public withSortOrder(sortOrder: ListCoreSpaceMemoriesRequestSortOrderEnum | string): ListCoreSpaceMemoriesRequest {
        this['sort_order'] = sortOrder;
        return this;
    }
    public set sortOrder(sortOrder: ListCoreSpaceMemoriesRequestSortOrderEnum | string  | undefined) {
        this['sort_order'] = sortOrder;
    }
    public get sortOrder(): ListCoreSpaceMemoriesRequestSortOrderEnum | string | undefined {
        return this['sort_order'];
    }
    public withLimit(limit: number): ListCoreSpaceMemoriesRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreSpaceMemoriesRequest {
        this['offset'] = offset;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreSpaceMemoriesRequestStrategyTypeEnum {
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
export enum ListCoreSpaceMemoriesRequestSortByEnum {
    CREATED_AT = 'created_at',
    UPDATED_AT = 'updated_at'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreSpaceMemoriesRequestSortOrderEnum {
    ASC = 'asc',
    DESC = 'desc'
}
