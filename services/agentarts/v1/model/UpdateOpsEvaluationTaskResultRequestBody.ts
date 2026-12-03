import { UpdateOpsEvaluationTaskResultRequestBodyCorrection } from './UpdateOpsEvaluationTaskResultRequestBodyCorrection';


export class UpdateOpsEvaluationTaskResultRequestBody {
    private 'task_id'?: string;
    private 'evaluator_id'?: string;
    private 'evaluator_version'?: string;
    private 'item_id'?: string;
    public correction?: UpdateOpsEvaluationTaskResultRequestBodyCorrection;
    public revoke?: boolean;
    public constructor(taskId?: string, evaluatorId?: string, evaluatorVersion?: string, itemId?: string, correction?: UpdateOpsEvaluationTaskResultRequestBodyCorrection) { 
        this['task_id'] = taskId;
        this['evaluator_id'] = evaluatorId;
        this['evaluator_version'] = evaluatorVersion;
        this['item_id'] = itemId;
        this['correction'] = correction;
    }
    public withTaskId(taskId: string): UpdateOpsEvaluationTaskResultRequestBody {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withEvaluatorId(evaluatorId: string): UpdateOpsEvaluationTaskResultRequestBody {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withEvaluatorVersion(evaluatorVersion: string): UpdateOpsEvaluationTaskResultRequestBody {
        this['evaluator_version'] = evaluatorVersion;
        return this;
    }
    public set evaluatorVersion(evaluatorVersion: string  | undefined) {
        this['evaluator_version'] = evaluatorVersion;
    }
    public get evaluatorVersion(): string | undefined {
        return this['evaluator_version'];
    }
    public withItemId(itemId: string): UpdateOpsEvaluationTaskResultRequestBody {
        this['item_id'] = itemId;
        return this;
    }
    public set itemId(itemId: string  | undefined) {
        this['item_id'] = itemId;
    }
    public get itemId(): string | undefined {
        return this['item_id'];
    }
    public withCorrection(correction: UpdateOpsEvaluationTaskResultRequestBodyCorrection): UpdateOpsEvaluationTaskResultRequestBody {
        this['correction'] = correction;
        return this;
    }
    public withRevoke(revoke: boolean): UpdateOpsEvaluationTaskResultRequestBody {
        this['revoke'] = revoke;
        return this;
    }
}