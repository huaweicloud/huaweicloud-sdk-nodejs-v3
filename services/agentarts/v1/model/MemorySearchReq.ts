

export class MemorySearchReq {
    public query?: string;
    private 'strategy_type'?: MemorySearchReqStrategyTypeEnum | string;
    private 'strategy_id'?: string;
    private 'actor_id'?: string;
    private 'assistant_id'?: string;
    private 'session_id'?: string;
    private 'memory_type'?: MemorySearchReqMemoryTypeEnum | string;
    private 'start_time'?: number;
    private 'end_time'?: number;
    private 'top_k'?: number;
    private 'min_score'?: number;
    private 'only_actived'?: boolean;
    public rerank?: boolean;
    public constructor() { 
    }
    public withQuery(query: string): MemorySearchReq {
        this['query'] = query;
        return this;
    }
    public withStrategyType(strategyType: MemorySearchReqStrategyTypeEnum | string): MemorySearchReq {
        this['strategy_type'] = strategyType;
        return this;
    }
    public set strategyType(strategyType: MemorySearchReqStrategyTypeEnum | string  | undefined) {
        this['strategy_type'] = strategyType;
    }
    public get strategyType(): MemorySearchReqStrategyTypeEnum | string | undefined {
        return this['strategy_type'];
    }
    public withStrategyId(strategyId: string): MemorySearchReq {
        this['strategy_id'] = strategyId;
        return this;
    }
    public set strategyId(strategyId: string  | undefined) {
        this['strategy_id'] = strategyId;
    }
    public get strategyId(): string | undefined {
        return this['strategy_id'];
    }
    public withActorId(actorId: string): MemorySearchReq {
        this['actor_id'] = actorId;
        return this;
    }
    public set actorId(actorId: string  | undefined) {
        this['actor_id'] = actorId;
    }
    public get actorId(): string | undefined {
        return this['actor_id'];
    }
    public withAssistantId(assistantId: string): MemorySearchReq {
        this['assistant_id'] = assistantId;
        return this;
    }
    public set assistantId(assistantId: string  | undefined) {
        this['assistant_id'] = assistantId;
    }
    public get assistantId(): string | undefined {
        return this['assistant_id'];
    }
    public withSessionId(sessionId: string): MemorySearchReq {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withMemoryType(memoryType: MemorySearchReqMemoryTypeEnum | string): MemorySearchReq {
        this['memory_type'] = memoryType;
        return this;
    }
    public set memoryType(memoryType: MemorySearchReqMemoryTypeEnum | string  | undefined) {
        this['memory_type'] = memoryType;
    }
    public get memoryType(): MemorySearchReqMemoryTypeEnum | string | undefined {
        return this['memory_type'];
    }
    public withStartTime(startTime: number): MemorySearchReq {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: number  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): number | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: number): MemorySearchReq {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: number  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): number | undefined {
        return this['end_time'];
    }
    public withTopK(topK: number): MemorySearchReq {
        this['top_k'] = topK;
        return this;
    }
    public set topK(topK: number  | undefined) {
        this['top_k'] = topK;
    }
    public get topK(): number | undefined {
        return this['top_k'];
    }
    public withMinScore(minScore: number): MemorySearchReq {
        this['min_score'] = minScore;
        return this;
    }
    public set minScore(minScore: number  | undefined) {
        this['min_score'] = minScore;
    }
    public get minScore(): number | undefined {
        return this['min_score'];
    }
    public withOnlyActived(onlyActived: boolean): MemorySearchReq {
        this['only_actived'] = onlyActived;
        return this;
    }
    public set onlyActived(onlyActived: boolean  | undefined) {
        this['only_actived'] = onlyActived;
    }
    public get onlyActived(): boolean | undefined {
        return this['only_actived'];
    }
    public withRerank(rerank: boolean): MemorySearchReq {
        this['rerank'] = rerank;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum MemorySearchReqStrategyTypeEnum {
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
export enum MemorySearchReqMemoryTypeEnum {
    MEMORY = 'memory',
    EPISODE = 'episode',
    REFLECTION = 'reflection'
}
