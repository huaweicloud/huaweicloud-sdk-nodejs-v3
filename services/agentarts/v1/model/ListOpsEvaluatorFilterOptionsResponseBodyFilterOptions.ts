

export class ListOpsEvaluatorFilterOptionsResponseBodyFilterOptions {
    private 'evaluator_type'?: Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorTypeEnum> | Array<number>;
    private 'turn_type'?: Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsTurnTypeEnum> | Array<string>;
    private 'evaluator_content_type'?: Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorContentTypeEnum> | Array<string>;
    private 'evaluator_objective_type'?: Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorObjectiveTypeEnum> | Array<string>;
    public constructor(evaluatorType?: Array<number>, turnType?: Array<string>, evaluatorContentType?: Array<string>, evaluatorObjectiveType?: Array<string>) { 
        this['evaluator_type'] = evaluatorType;
        this['turn_type'] = turnType;
        this['evaluator_content_type'] = evaluatorContentType;
        this['evaluator_objective_type'] = evaluatorObjectiveType;
    }
    public withEvaluatorType(evaluatorType: Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorTypeEnum> | Array<number>): ListOpsEvaluatorFilterOptionsResponseBodyFilterOptions {
        this['evaluator_type'] = evaluatorType;
        return this;
    }
    public set evaluatorType(evaluatorType: Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorTypeEnum> | Array<number>  | undefined) {
        this['evaluator_type'] = evaluatorType;
    }
    public get evaluatorType(): Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorTypeEnum> | Array<number> | undefined {
        return this['evaluator_type'];
    }
    public withTurnType(turnType: Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsTurnTypeEnum> | Array<string>): ListOpsEvaluatorFilterOptionsResponseBodyFilterOptions {
        this['turn_type'] = turnType;
        return this;
    }
    public set turnType(turnType: Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsTurnTypeEnum> | Array<string>  | undefined) {
        this['turn_type'] = turnType;
    }
    public get turnType(): Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsTurnTypeEnum> | Array<string> | undefined {
        return this['turn_type'];
    }
    public withEvaluatorContentType(evaluatorContentType: Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorContentTypeEnum> | Array<string>): ListOpsEvaluatorFilterOptionsResponseBodyFilterOptions {
        this['evaluator_content_type'] = evaluatorContentType;
        return this;
    }
    public set evaluatorContentType(evaluatorContentType: Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorContentTypeEnum> | Array<string>  | undefined) {
        this['evaluator_content_type'] = evaluatorContentType;
    }
    public get evaluatorContentType(): Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorContentTypeEnum> | Array<string> | undefined {
        return this['evaluator_content_type'];
    }
    public withEvaluatorObjectiveType(evaluatorObjectiveType: Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorObjectiveTypeEnum> | Array<string>): ListOpsEvaluatorFilterOptionsResponseBodyFilterOptions {
        this['evaluator_objective_type'] = evaluatorObjectiveType;
        return this;
    }
    public set evaluatorObjectiveType(evaluatorObjectiveType: Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorObjectiveTypeEnum> | Array<string>  | undefined) {
        this['evaluator_objective_type'] = evaluatorObjectiveType;
    }
    public get evaluatorObjectiveType(): Array<ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorObjectiveTypeEnum> | Array<string> | undefined {
        return this['evaluator_objective_type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorTypeEnum {
    NUMBER_1 = 1,
    NUMBER_2 = 2,
    NUMBER_3 = 3
}
/**
    * @export
    * @enum {string}
    */
export enum ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsTurnTypeEnum {
    SINGLE = 'single',
    MULTI = 'multi'
}
/**
    * @export
    * @enum {string}
    */
export enum ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorContentTypeEnum {
    TEXT = 'text',
    TRAJECTORY = 'trajectory'
}
/**
    * @export
    * @enum {string}
    */
export enum ListOpsEvaluatorFilterOptionsResponseBodyFilterOptionsEvaluatorObjectiveTypeEnum {
    TASK_COMPLETION = 'TASK_COMPLETION',
    OUTPUT_QUALITY = 'OUTPUT_QUALITY',
    SECURITY = 'SECURITY',
    TOOL_INVOCATION = 'TOOL_INVOCATION',
    TRAJECTORY_QUALITY = 'TRAJECTORY_QUALITY'
}
