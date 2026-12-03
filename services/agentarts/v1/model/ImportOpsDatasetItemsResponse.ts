
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ImportOpsDatasetItemsResponse extends SdkResponse {
    private 'import_task_id'?: string;
    private 'obs_url'?: string;
    public constructor() { 
        super();
    }
    public withImportTaskId(importTaskId: string): ImportOpsDatasetItemsResponse {
        this['import_task_id'] = importTaskId;
        return this;
    }
    public set importTaskId(importTaskId: string  | undefined) {
        this['import_task_id'] = importTaskId;
    }
    public get importTaskId(): string | undefined {
        return this['import_task_id'];
    }
    public withObsUrl(obsUrl: string): ImportOpsDatasetItemsResponse {
        this['obs_url'] = obsUrl;
        return this;
    }
    public set obsUrl(obsUrl: string  | undefined) {
        this['obs_url'] = obsUrl;
    }
    public get obsUrl(): string | undefined {
        return this['obs_url'];
    }
}