

export class BatchDeletePodSuccessItem {
    private 'pod_id'?: string;
    public constructor() { 
    }
    public withPodId(podId: string): BatchDeletePodSuccessItem {
        this['pod_id'] = podId;
        return this;
    }
    public set podId(podId: string  | undefined) {
        this['pod_id'] = podId;
    }
    public get podId(): string | undefined {
        return this['pod_id'];
    }
}