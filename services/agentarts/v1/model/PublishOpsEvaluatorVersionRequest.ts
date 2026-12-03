import { CreateOpsEvaluatorRequestBody } from './CreateOpsEvaluatorRequestBody';


export class PublishOpsEvaluatorVersionRequest {
    private 'evaluator_id'?: string;
    public body?: CreateOpsEvaluatorRequestBody;
    public constructor(evaluatorId?: string) { 
        this['evaluator_id'] = evaluatorId;
    }
    public withEvaluatorId(evaluatorId: string): PublishOpsEvaluatorVersionRequest {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withBody(body: CreateOpsEvaluatorRequestBody): PublishOpsEvaluatorVersionRequest {
        this['body'] = body;
        return this;
    }
}