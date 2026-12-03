

export class EvaluationOpsFilters {
    private 'logic_op'?: string;
    private 'filter_conditions'?: Array<object>;
    public constructor() { 
    }
    public withLogicOp(logicOp: string): EvaluationOpsFilters {
        this['logic_op'] = logicOp;
        return this;
    }
    public set logicOp(logicOp: string  | undefined) {
        this['logic_op'] = logicOp;
    }
    public get logicOp(): string | undefined {
        return this['logic_op'];
    }
    public withFilterConditions(filterConditions: Array<object>): EvaluationOpsFilters {
        this['filter_conditions'] = filterConditions;
        return this;
    }
    public set filterConditions(filterConditions: Array<object>  | undefined) {
        this['filter_conditions'] = filterConditions;
    }
    public get filterConditions(): Array<object> | undefined {
        return this['filter_conditions'];
    }
}