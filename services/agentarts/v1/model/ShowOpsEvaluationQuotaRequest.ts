

export class ShowOpsEvaluationQuotaRequest {
    public type?: ShowOpsEvaluationQuotaRequestTypeEnum | string;
    public constructor() { 
    }
    public withType(type: ShowOpsEvaluationQuotaRequestTypeEnum | string): ShowOpsEvaluationQuotaRequest {
        this['type'] = type;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowOpsEvaluationQuotaRequestTypeEnum {
    EVALUATION_TASK_COUNT = 'evaluation_task_count',
    PARALLEL_ONLINE_EVALUATION_TASK_COUNT = 'parallel_online_evaluation_task_count',
    SYNTHESIS_TASK_COUNT = 'synthesis_task_count',
    PARALLEL_SYNTHESIS_TASK_COUNT = 'parallel_synthesis_task_count',
    DATASET_COUNT = 'dataset_count',
    EVALUATOR_COUNT = 'evaluator_count',
    LABEL_COUNT = 'label_count'
}
