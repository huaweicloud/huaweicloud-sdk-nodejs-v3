

export class DeleteOpsEvaluatorRequest {
    private 'evaluator_id'?: string;
    public constructor(evaluatorId?: string) { 
        this['evaluator_id'] = evaluatorId;
    }
    public withEvaluatorId(evaluatorId: string): DeleteOpsEvaluatorRequest {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
}