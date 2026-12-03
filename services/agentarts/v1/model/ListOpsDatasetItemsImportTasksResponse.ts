import { OpsImportTaskOutput } from './OpsImportTaskOutput';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsDatasetItemsImportTasksResponse extends SdkResponse {
    private 'import_tasks'?: Array<OpsImportTaskOutput>;
    public constructor() { 
        super();
    }
    public withImportTasks(importTasks: Array<OpsImportTaskOutput>): ListOpsDatasetItemsImportTasksResponse {
        this['import_tasks'] = importTasks;
        return this;
    }
    public set importTasks(importTasks: Array<OpsImportTaskOutput>  | undefined) {
        this['import_tasks'] = importTasks;
    }
    public get importTasks(): Array<OpsImportTaskOutput> | undefined {
        return this['import_tasks'];
    }
}