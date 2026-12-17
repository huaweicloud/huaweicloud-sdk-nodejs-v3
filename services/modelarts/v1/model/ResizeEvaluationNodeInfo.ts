

export class ResizeEvaluationNodeInfo {
    public batchUID?: string;
    public constructor(batchUID?: string) { 
        this['batchUID'] = batchUID;
    }
    public withBatchUID(batchUID: string): ResizeEvaluationNodeInfo {
        this['batchUID'] = batchUID;
        return this;
    }
}