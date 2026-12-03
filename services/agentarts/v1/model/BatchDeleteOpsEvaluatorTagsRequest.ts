import { OpsResourceTagsBatchOptionRequestBody } from './OpsResourceTagsBatchOptionRequestBody';


export class BatchDeleteOpsEvaluatorTagsRequest {
    private 'evaluator_id'?: string;
    public body?: OpsResourceTagsBatchOptionRequestBody;
    public constructor(evaluatorId?: string) { 
        this['evaluator_id'] = evaluatorId;
    }
    public withEvaluatorId(evaluatorId: string): BatchDeleteOpsEvaluatorTagsRequest {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withBody(body: OpsResourceTagsBatchOptionRequestBody): BatchDeleteOpsEvaluatorTagsRequest {
        this['body'] = body;
        return this;
    }
}