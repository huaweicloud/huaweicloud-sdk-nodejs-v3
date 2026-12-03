import { CoreSpaceTag } from './CoreSpaceTag';


export class CoreSpaceSummary {
    public id?: string;
    public name?: string;
    public description?: string;
    public status?: CoreSpaceSummaryStatusEnum | string;
    private 'memory_strategy_count'?: number;
    private 'message_ttl_hours'?: number;
    private 'message_ttl_days'?: number;
    public tags?: Array<CoreSpaceTag>;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor(id?: string, name?: string, status?: string, memoryStrategyCount?: number, messageTtlDays?: number, createdAt?: Date, updatedAt?: Date) { 
        this['id'] = id;
        this['name'] = name;
        this['status'] = status;
        this['memory_strategy_count'] = memoryStrategyCount;
        this['message_ttl_days'] = messageTtlDays;
        this['created_at'] = createdAt;
        this['updated_at'] = updatedAt;
    }
    public withId(id: string): CoreSpaceSummary {
        this['id'] = id;
        return this;
    }
    public withName(name: string): CoreSpaceSummary {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CoreSpaceSummary {
        this['description'] = description;
        return this;
    }
    public withStatus(status: CoreSpaceSummaryStatusEnum | string): CoreSpaceSummary {
        this['status'] = status;
        return this;
    }
    public withMemoryStrategyCount(memoryStrategyCount: number): CoreSpaceSummary {
        this['memory_strategy_count'] = memoryStrategyCount;
        return this;
    }
    public set memoryStrategyCount(memoryStrategyCount: number  | undefined) {
        this['memory_strategy_count'] = memoryStrategyCount;
    }
    public get memoryStrategyCount(): number | undefined {
        return this['memory_strategy_count'];
    }
    public withMessageTtlHours(messageTtlHours: number): CoreSpaceSummary {
        this['message_ttl_hours'] = messageTtlHours;
        return this;
    }
    public set messageTtlHours(messageTtlHours: number  | undefined) {
        this['message_ttl_hours'] = messageTtlHours;
    }
    public get messageTtlHours(): number | undefined {
        return this['message_ttl_hours'];
    }
    public withMessageTtlDays(messageTtlDays: number): CoreSpaceSummary {
        this['message_ttl_days'] = messageTtlDays;
        return this;
    }
    public set messageTtlDays(messageTtlDays: number  | undefined) {
        this['message_ttl_days'] = messageTtlDays;
    }
    public get messageTtlDays(): number | undefined {
        return this['message_ttl_days'];
    }
    public withTags(tags: Array<CoreSpaceTag>): CoreSpaceSummary {
        this['tags'] = tags;
        return this;
    }
    public withCreatedAt(createdAt: Date): CoreSpaceSummary {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreSpaceSummary {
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
export enum CoreSpaceSummaryStatusEnum {
    CREATING = 'creating',
    RUNNING = 'running',
    DELETED = 'deleted',
    CREATE_FAILED = 'create_failed'
}
