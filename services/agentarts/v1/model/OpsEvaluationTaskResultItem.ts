import { OpsEvaluationItemEvaluation } from './OpsEvaluationItemEvaluation';


export class OpsEvaluationTaskResultItem {
    private 'item_id'?: string;
    private 'session_id'?: string;
    private 'dataset_id'?: string;
    private 'dataset_version'?: string;
    private 'dataset_name'?: string;
    private 'task_id'?: string;
    private 'task_name'?: string;
    private 'item_data'?: Array<object>;
    private 'agent_output'?: Array<string>;
    private 'trace_ids'?: Array<string>;
    public evaluations?: Array<OpsEvaluationItemEvaluation>;
    public annotations?: Array<object>;
    public constructor() { 
    }
    public withItemId(itemId: string): OpsEvaluationTaskResultItem {
        this['item_id'] = itemId;
        return this;
    }
    public set itemId(itemId: string  | undefined) {
        this['item_id'] = itemId;
    }
    public get itemId(): string | undefined {
        return this['item_id'];
    }
    public withSessionId(sessionId: string): OpsEvaluationTaskResultItem {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withDatasetId(datasetId: string): OpsEvaluationTaskResultItem {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withDatasetVersion(datasetVersion: string): OpsEvaluationTaskResultItem {
        this['dataset_version'] = datasetVersion;
        return this;
    }
    public set datasetVersion(datasetVersion: string  | undefined) {
        this['dataset_version'] = datasetVersion;
    }
    public get datasetVersion(): string | undefined {
        return this['dataset_version'];
    }
    public withDatasetName(datasetName: string): OpsEvaluationTaskResultItem {
        this['dataset_name'] = datasetName;
        return this;
    }
    public set datasetName(datasetName: string  | undefined) {
        this['dataset_name'] = datasetName;
    }
    public get datasetName(): string | undefined {
        return this['dataset_name'];
    }
    public withTaskId(taskId: string): OpsEvaluationTaskResultItem {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withTaskName(taskName: string): OpsEvaluationTaskResultItem {
        this['task_name'] = taskName;
        return this;
    }
    public set taskName(taskName: string  | undefined) {
        this['task_name'] = taskName;
    }
    public get taskName(): string | undefined {
        return this['task_name'];
    }
    public withItemData(itemData: Array<object>): OpsEvaluationTaskResultItem {
        this['item_data'] = itemData;
        return this;
    }
    public set itemData(itemData: Array<object>  | undefined) {
        this['item_data'] = itemData;
    }
    public get itemData(): Array<object> | undefined {
        return this['item_data'];
    }
    public withAgentOutput(agentOutput: Array<string>): OpsEvaluationTaskResultItem {
        this['agent_output'] = agentOutput;
        return this;
    }
    public set agentOutput(agentOutput: Array<string>  | undefined) {
        this['agent_output'] = agentOutput;
    }
    public get agentOutput(): Array<string> | undefined {
        return this['agent_output'];
    }
    public withTraceIds(traceIds: Array<string>): OpsEvaluationTaskResultItem {
        this['trace_ids'] = traceIds;
        return this;
    }
    public set traceIds(traceIds: Array<string>  | undefined) {
        this['trace_ids'] = traceIds;
    }
    public get traceIds(): Array<string> | undefined {
        return this['trace_ids'];
    }
    public withEvaluations(evaluations: Array<OpsEvaluationItemEvaluation>): OpsEvaluationTaskResultItem {
        this['evaluations'] = evaluations;
        return this;
    }
    public withAnnotations(annotations: Array<object>): OpsEvaluationTaskResultItem {
        this['annotations'] = annotations;
        return this;
    }
}