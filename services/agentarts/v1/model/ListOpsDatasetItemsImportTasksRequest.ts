

export class ListOpsDatasetItemsImportTasksRequest {
    private 'dataset_id'?: string;
    private 'task_id'?: string;
    public constructor(datasetId?: string) { 
        this['dataset_id'] = datasetId;
    }
    public withDatasetId(datasetId: string): ListOpsDatasetItemsImportTasksRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withTaskId(taskId: string): ListOpsDatasetItemsImportTasksRequest {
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