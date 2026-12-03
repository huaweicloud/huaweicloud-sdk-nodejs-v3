
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ImportOpsResultsResponse extends SdkResponse {
    private 'dataset_id'?: string;
    public constructor() { 
        super();
    }
    public withDatasetId(datasetId: string): ImportOpsResultsResponse {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
}