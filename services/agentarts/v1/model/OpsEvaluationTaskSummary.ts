import { OpsTmsTag } from './OpsTmsTag';


export class OpsEvaluationTaskSummary {
    public id?: string;
    public name?: string;
    public description?: string;
    private 'eval_mode'?: string;
    public status?: string;
    private 'dataset_id'?: string;
    private 'dataset_name'?: string;
    private 'input_source_type'?: string;
    private 'created_at'?: string;
    private 'updated_at'?: string;
    public tags?: Array<OpsTmsTag>;
    public constructor() { 
    }
    public withId(id: string): OpsEvaluationTaskSummary {
        this['id'] = id;
        return this;
    }
    public withName(name: string): OpsEvaluationTaskSummary {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): OpsEvaluationTaskSummary {
        this['description'] = description;
        return this;
    }
    public withEvalMode(evalMode: string): OpsEvaluationTaskSummary {
        this['eval_mode'] = evalMode;
        return this;
    }
    public set evalMode(evalMode: string  | undefined) {
        this['eval_mode'] = evalMode;
    }
    public get evalMode(): string | undefined {
        return this['eval_mode'];
    }
    public withStatus(status: string): OpsEvaluationTaskSummary {
        this['status'] = status;
        return this;
    }
    public withDatasetId(datasetId: string): OpsEvaluationTaskSummary {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withDatasetName(datasetName: string): OpsEvaluationTaskSummary {
        this['dataset_name'] = datasetName;
        return this;
    }
    public set datasetName(datasetName: string  | undefined) {
        this['dataset_name'] = datasetName;
    }
    public get datasetName(): string | undefined {
        return this['dataset_name'];
    }
    public withInputSourceType(inputSourceType: string): OpsEvaluationTaskSummary {
        this['input_source_type'] = inputSourceType;
        return this;
    }
    public set inputSourceType(inputSourceType: string  | undefined) {
        this['input_source_type'] = inputSourceType;
    }
    public get inputSourceType(): string | undefined {
        return this['input_source_type'];
    }
    public withCreatedAt(createdAt: string): OpsEvaluationTaskSummary {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: string  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): string | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: string): OpsEvaluationTaskSummary {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: string  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): string | undefined {
        return this['updated_at'];
    }
    public withTags(tags: Array<OpsTmsTag>): OpsEvaluationTaskSummary {
        this['tags'] = tags;
        return this;
    }
}