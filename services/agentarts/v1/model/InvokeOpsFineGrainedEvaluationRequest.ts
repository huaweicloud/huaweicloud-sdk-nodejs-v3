import { InvokeOpsFineGrainedEvaluationRequestBody } from './InvokeOpsFineGrainedEvaluationRequestBody';


export class InvokeOpsFineGrainedEvaluationRequest {
    private 'evaluator_id'?: string;
    public body?: InvokeOpsFineGrainedEvaluationRequestBody;
    public constructor(evaluatorId?: string) { 
        this['evaluator_id'] = evaluatorId;
    }
    public withEvaluatorId(evaluatorId: string): InvokeOpsFineGrainedEvaluationRequest {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withBody(body: InvokeOpsFineGrainedEvaluationRequestBody): InvokeOpsFineGrainedEvaluationRequest {
        this['body'] = body;
        return this;
    }
}