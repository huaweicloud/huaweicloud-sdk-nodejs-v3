

export class BatchDeleteOpsEvaluatorRequestBody {
    private 'evaluator_ids'?: Array<string>;
    public constructor() { 
    }
    public withEvaluatorIds(evaluatorIds: Array<string>): BatchDeleteOpsEvaluatorRequestBody {
        this['evaluator_ids'] = evaluatorIds;
        return this;
    }
    public set evaluatorIds(evaluatorIds: Array<string>  | undefined) {
        this['evaluator_ids'] = evaluatorIds;
    }
    public get evaluatorIds(): Array<string> | undefined {
        return this['evaluator_ids'];
    }
}