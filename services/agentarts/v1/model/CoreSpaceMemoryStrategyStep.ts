

export class CoreSpaceMemoryStrategyStep {
    public id?: string;
    private 'step_order'?: number;
    private 'step_type'?: CoreSpaceMemoryStrategyStepStepTypeEnum | string;
    private 'isolation_level'?: CoreSpaceMemoryStrategyStepIsolationLevelEnum | string;
    public instruction?: string;
    private 'output_schema'?: string;
    public enabled?: boolean;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor(id?: string, stepOrder?: number, stepType?: string, enabled?: boolean, createdAt?: Date, updatedAt?: Date) { 
        this['id'] = id;
        this['step_order'] = stepOrder;
        this['step_type'] = stepType;
        this['enabled'] = enabled;
        this['created_at'] = createdAt;
        this['updated_at'] = updatedAt;
    }
    public withId(id: string): CoreSpaceMemoryStrategyStep {
        this['id'] = id;
        return this;
    }
    public withStepOrder(stepOrder: number): CoreSpaceMemoryStrategyStep {
        this['step_order'] = stepOrder;
        return this;
    }
    public set stepOrder(stepOrder: number  | undefined) {
        this['step_order'] = stepOrder;
    }
    public get stepOrder(): number | undefined {
        return this['step_order'];
    }
    public withStepType(stepType: CoreSpaceMemoryStrategyStepStepTypeEnum | string): CoreSpaceMemoryStrategyStep {
        this['step_type'] = stepType;
        return this;
    }
    public set stepType(stepType: CoreSpaceMemoryStrategyStepStepTypeEnum | string  | undefined) {
        this['step_type'] = stepType;
    }
    public get stepType(): CoreSpaceMemoryStrategyStepStepTypeEnum | string | undefined {
        return this['step_type'];
    }
    public withIsolationLevel(isolationLevel: CoreSpaceMemoryStrategyStepIsolationLevelEnum | string): CoreSpaceMemoryStrategyStep {
        this['isolation_level'] = isolationLevel;
        return this;
    }
    public set isolationLevel(isolationLevel: CoreSpaceMemoryStrategyStepIsolationLevelEnum | string  | undefined) {
        this['isolation_level'] = isolationLevel;
    }
    public get isolationLevel(): CoreSpaceMemoryStrategyStepIsolationLevelEnum | string | undefined {
        return this['isolation_level'];
    }
    public withInstruction(instruction: string): CoreSpaceMemoryStrategyStep {
        this['instruction'] = instruction;
        return this;
    }
    public withOutputSchema(outputSchema: string): CoreSpaceMemoryStrategyStep {
        this['output_schema'] = outputSchema;
        return this;
    }
    public set outputSchema(outputSchema: string  | undefined) {
        this['output_schema'] = outputSchema;
    }
    public get outputSchema(): string | undefined {
        return this['output_schema'];
    }
    public withEnabled(enabled: boolean): CoreSpaceMemoryStrategyStep {
        this['enabled'] = enabled;
        return this;
    }
    public withCreatedAt(createdAt: Date): CoreSpaceMemoryStrategyStep {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreSpaceMemoryStrategyStep {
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
export enum CoreSpaceMemoryStrategyStepStepTypeEnum {
    EXTRACTION = 'extraction',
    CONSOLIDATION = 'consolidation',
    REFLECTION = 'reflection'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreSpaceMemoryStrategyStepIsolationLevelEnum {
    ACTOR = 'actor',
    SESSION = 'session'
}
