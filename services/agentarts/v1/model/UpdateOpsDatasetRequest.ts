import { UpdateOpsDatasetRequestBody } from './UpdateOpsDatasetRequestBody';


export class UpdateOpsDatasetRequest {
    private 'dataset_id'?: string;
    public body?: UpdateOpsDatasetRequestBody;
    public constructor(datasetId?: string) { 
        this['dataset_id'] = datasetId;
    }
    public withDatasetId(datasetId: string): UpdateOpsDatasetRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withBody(body: UpdateOpsDatasetRequestBody): UpdateOpsDatasetRequest {
        this['body'] = body;
        return this;
    }
}