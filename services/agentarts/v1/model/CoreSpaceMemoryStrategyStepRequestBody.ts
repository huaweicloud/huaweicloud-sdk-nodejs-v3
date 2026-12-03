

export class CoreSpaceMemoryStrategyStepRequestBody {
    private 'step_order'?: number;
    public instruction?: string;
    public constructor(stepOrder?: number) { 
        this['step_order'] = stepOrder;
    }
    public withStepOrder(stepOrder: number): CoreSpaceMemoryStrategyStepRequestBody {
        this['step_order'] = stepOrder;
        return this;
    }
    public set stepOrder(stepOrder: number  | undefined) {
        this['step_order'] = stepOrder;
    }
    public get stepOrder(): number | undefined {
        return this['step_order'];
    }
    public withInstruction(instruction: string): CoreSpaceMemoryStrategyStepRequestBody {
        this['instruction'] = instruction;
        return this;
    }
}