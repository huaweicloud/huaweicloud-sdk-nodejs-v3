import { ImportOpsResultsRequestBodySchemaMapping } from './ImportOpsResultsRequestBodySchemaMapping';


export class ImportOpsResultsRequestBody {
    public type?: ImportOpsResultsRequestBodyTypeEnum | string;
    private 'dataset_id'?: string;
    private 'task_id'?: string;
    private 'dataset_name'?: string;
    private 'dataset_description'?: string;
    private 'is_published'?: boolean;
    public overwrite?: boolean;
    private 'schema_mapping'?: Array<ImportOpsResultsRequestBodySchemaMapping>;
    public ids?: Array<string>;
    public constructor() { 
    }
    public withType(type: ImportOpsResultsRequestBodyTypeEnum | string): ImportOpsResultsRequestBody {
        this['type'] = type;
        return this;
    }
    public withDatasetId(datasetId: string): ImportOpsResultsRequestBody {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withTaskId(taskId: string): ImportOpsResultsRequestBody {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withDatasetName(datasetName: string): ImportOpsResultsRequestBody {
        this['dataset_name'] = datasetName;
        return this;
    }
    public set datasetName(datasetName: string  | undefined) {
        this['dataset_name'] = datasetName;
    }
    public get datasetName(): string | undefined {
        return this['dataset_name'];
    }
    public withDatasetDescription(datasetDescription: string): ImportOpsResultsRequestBody {
        this['dataset_description'] = datasetDescription;
        return this;
    }
    public set datasetDescription(datasetDescription: string  | undefined) {
        this['dataset_description'] = datasetDescription;
    }
    public get datasetDescription(): string | undefined {
        return this['dataset_description'];
    }
    public withIsPublished(isPublished: boolean): ImportOpsResultsRequestBody {
        this['is_published'] = isPublished;
        return this;
    }
    public set isPublished(isPublished: boolean  | undefined) {
        this['is_published'] = isPublished;
    }
    public get isPublished(): boolean | undefined {
        return this['is_published'];
    }
    public withOverwrite(overwrite: boolean): ImportOpsResultsRequestBody {
        this['overwrite'] = overwrite;
        return this;
    }
    public withSchemaMapping(schemaMapping: Array<ImportOpsResultsRequestBodySchemaMapping>): ImportOpsResultsRequestBody {
        this['schema_mapping'] = schemaMapping;
        return this;
    }
    public set schemaMapping(schemaMapping: Array<ImportOpsResultsRequestBodySchemaMapping>  | undefined) {
        this['schema_mapping'] = schemaMapping;
    }
    public get schemaMapping(): Array<ImportOpsResultsRequestBodySchemaMapping> | undefined {
        return this['schema_mapping'];
    }
    public withIds(ids: Array<string>): ImportOpsResultsRequestBody {
        this['ids'] = ids;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ImportOpsResultsRequestBodyTypeEnum {
    EVALUATION_TASK = 'evaluation-task',
    DATASETS_SYNTHESIS = 'datasets-synthesis'
}
