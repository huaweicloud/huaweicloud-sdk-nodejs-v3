

export class CoreSpaceBuiltinMemoryStrategyStep {
    private 'step_order'?: number;
    private 'step_type'?: CoreSpaceBuiltinMemoryStrategyStepStepTypeEnum | string;
    private 'isolation_level'?: CoreSpaceBuiltinMemoryStrategyStepIsolationLevelEnum | string;
    public instruction?: string;
    private 'output_schema'?: string;
    public constructor(stepOrder?: number, stepType?: string) { 
        this['step_order'] = stepOrder;
        this['step_type'] = stepType;
    }
    public withStepOrder(stepOrder: number): CoreSpaceBuiltinMemoryStrategyStep {
        this['step_order'] = stepOrder;
        return this;
    }
    public set stepOrder(stepOrder: number  | undefined) {
        this['step_order'] = stepOrder;
    }
    public get stepOrder(): number | undefined {
        return this['step_order'];
    }
    public withStepType(stepType: CoreSpaceBuiltinMemoryStrategyStepStepTypeEnum | string): CoreSpaceBuiltinMemoryStrategyStep {
        this['step_type'] = stepType;
        return this;
    }
    public set stepType(stepType: CoreSpaceBuiltinMemoryStrategyStepStepTypeEnum | string  | undefined) {
        this['step_type'] = stepType;
    }
    public get stepType(): CoreSpaceBuiltinMemoryStrategyStepStepTypeEnum | string | undefined {
        return this['step_type'];
    }
    public withIsolationLevel(isolationLevel: CoreSpaceBuiltinMemoryStrategyStepIsolationLevelEnum | string): CoreSpaceBuiltinMemoryStrategyStep {
        this['isolation_level'] = isolationLevel;
        return this;
    }
    public set isolationLevel(isolationLevel: CoreSpaceBuiltinMemoryStrategyStepIsolationLevelEnum | string  | undefined) {
        this['isolation_level'] = isolationLevel;
    }
    public get isolationLevel(): CoreSpaceBuiltinMemoryStrategyStepIsolationLevelEnum | string | undefined {
        return this['isolation_level'];
    }
    public withInstruction(instruction: string): CoreSpaceBuiltinMemoryStrategyStep {
        this['instruction'] = instruction;
        return this;
    }
    public withOutputSchema(outputSchema: string): CoreSpaceBuiltinMemoryStrategyStep {
        this['output_schema'] = outputSchema;
        return this;
    }
    public set outputSchema(outputSchema: string  | undefined) {
        this['output_schema'] = outputSchema;
    }
    public get outputSchema(): string | undefined {
        return this['output_schema'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreSpaceBuiltinMemoryStrategyStepStepTypeEnum {
    EXTRACTION = 'extraction',
    CONSOLIDATION = 'consolidation',
    REFLECTION = 'reflection'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreSpaceBuiltinMemoryStrategyStepIsolationLevelEnum {
    ACTOR = 'actor',
    SESSION = 'session'
}
