

export class ListOpsEvaluatorVersionsRequest {
    private 'evaluator_id'?: string;
    public offset?: number;
    public limit?: number;
    public constructor(evaluatorId?: string) { 
        this['evaluator_id'] = evaluatorId;
    }
    public withEvaluatorId(evaluatorId: string): ListOpsEvaluatorVersionsRequest {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withOffset(offset: number): ListOpsEvaluatorVersionsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsEvaluatorVersionsRequest {
        this['limit'] = limit;
        return this;
    }
}