import { CompareEvaluation } from './CompareEvaluation';
import { CompareItemData } from './CompareItemData';


export class CompareGroupItem {
    private 'item_id'?: string;
    private 'item_data'?: Array<CompareItemData>;
    private 'dataset_id'?: string;
    private 'dataset_version'?: string;
    public evaluations?: Array<CompareEvaluation>;
    private 'task_name'?: string;
    private 'task_id'?: string;
    public constructor() { 
    }
    public withItemId(itemId: string): CompareGroupItem {
        this['item_id'] = itemId;
        return this;
    }
    public set itemId(itemId: string  | undefined) {
        this['item_id'] = itemId;
    }
    public get itemId(): string | undefined {
        return this['item_id'];
    }
    public withItemData(itemData: Array<CompareItemData>): CompareGroupItem {
        this['item_data'] = itemData;
        return this;
    }
    public set itemData(itemData: Array<CompareItemData>  | undefined) {
        this['item_data'] = itemData;
    }
    public get itemData(): Array<CompareItemData> | undefined {
        return this['item_data'];
    }
    public withDatasetId(datasetId: string): CompareGroupItem {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withDatasetVersion(datasetVersion: string): CompareGroupItem {
        this['dataset_version'] = datasetVersion;
        return this;
    }
    public set datasetVersion(datasetVersion: string  | undefined) {
        this['dataset_version'] = datasetVersion;
    }
    public get datasetVersion(): string | undefined {
        return this['dataset_version'];
    }
    public withEvaluations(evaluations: Array<CompareEvaluation>): CompareGroupItem {
        this['evaluations'] = evaluations;
        return this;
    }
    public withTaskName(taskName: string): CompareGroupItem {
        this['task_name'] = taskName;
        return this;
    }
    public set taskName(taskName: string  | undefined) {
        this['task_name'] = taskName;
    }
    public get taskName(): string | undefined {
        return this['task_name'];
    }
    public withTaskId(taskId: string): CompareGroupItem {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
}