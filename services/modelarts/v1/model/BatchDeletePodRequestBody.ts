

export class BatchDeletePodRequestBody {
    private 'pod_ids'?: Array<string>;
    public constructor(podIds?: Array<string>) { 
        this['pod_ids'] = podIds;
    }
    public withPodIds(podIds: Array<string>): BatchDeletePodRequestBody {
        this['pod_ids'] = podIds;
        return this;
    }
    public set podIds(podIds: Array<string>  | undefined) {
        this['pod_ids'] = podIds;
    }
    public get podIds(): Array<string> | undefined {
        return this['pod_ids'];
    }
}