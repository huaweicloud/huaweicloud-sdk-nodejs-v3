import { OpsDatasetSummary } from './OpsDatasetSummary';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsDatasetsResponse extends SdkResponse {
    public datasets?: Array<OpsDatasetSummary>;
    public total?: number;
    public constructor() { 
        super();
    }
    public withDatasets(datasets: Array<OpsDatasetSummary>): ListOpsDatasetsResponse {
        this['datasets'] = datasets;
        return this;
    }
    public withTotal(total: number): ListOpsDatasetsResponse {
        this['total'] = total;
        return this;
    }
}