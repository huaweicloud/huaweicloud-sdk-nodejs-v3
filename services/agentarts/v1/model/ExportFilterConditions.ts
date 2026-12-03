

export class ExportFilterConditions {
    private 'actor_id'?: string;
    private 'session_id'?: string;
    private 'strategy_type'?: ExportFilterConditionsStrategyTypeEnum | string;
    private 'start_time'?: number;
    private 'end_time'?: number;
    public constructor() { 
    }
    public withActorId(actorId: string): ExportFilterConditions {
        this['actor_id'] = actorId;
        return this;
    }
    public set actorId(actorId: string  | undefined) {
        this['actor_id'] = actorId;
    }
    public get actorId(): string | undefined {
        return this['actor_id'];
    }
    public withSessionId(sessionId: string): ExportFilterConditions {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withStrategyType(strategyType: ExportFilterConditionsStrategyTypeEnum | string): ExportFilterConditions {
        this['strategy_type'] = strategyType;
        return this;
    }
    public set strategyType(strategyType: ExportFilterConditionsStrategyTypeEnum | string  | undefined) {
        this['strategy_type'] = strategyType;
    }
    public get strategyType(): ExportFilterConditionsStrategyTypeEnum | string | undefined {
        return this['strategy_type'];
    }
    public withStartTime(startTime: number): ExportFilterConditions {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: number  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): number | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: number): ExportFilterConditions {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: number  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): number | undefined {
        return this['end_time'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ExportFilterConditionsStrategyTypeEnum {
    SEMANTIC = 'semantic',
    SUMMARY = 'summary',
    USER_PREFERENCE = 'user_preference',
    EPISODIC = 'episodic',
    EVENT = 'event',
    CUSTOM = 'custom',
    PROCEDURAL = 'procedural'
}
