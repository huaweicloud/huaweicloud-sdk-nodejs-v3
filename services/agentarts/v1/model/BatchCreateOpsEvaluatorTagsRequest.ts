import { OpsResourceTagsBatchOptionRequestBody } from './OpsResourceTagsBatchOptionRequestBody';


export class BatchCreateOpsEvaluatorTagsRequest {
    private 'evaluator_id'?: string;
    public body?: OpsResourceTagsBatchOptionRequestBody;
    public constructor(evaluatorId?: string) { 
        this['evaluator_id'] = evaluatorId;
    }
    public withEvaluatorId(evaluatorId: string): BatchCreateOpsEvaluatorTagsRequest {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withBody(body: OpsResourceTagsBatchOptionRequestBody): BatchCreateOpsEvaluatorTagsRequest {
        this['body'] = body;
        return this;
    }
}