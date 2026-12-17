import { BatchResizeEvaluationPoolNodesRequestBody } from './BatchResizeEvaluationPoolNodesRequestBody';


export class BatchResizeEvaluatePoolNodesRequest {
    private 'pool_name'?: string;
    public body?: BatchResizeEvaluationPoolNodesRequestBody;
    public constructor(poolName?: string) { 
        this['pool_name'] = poolName;
    }
    public withPoolName(poolName: string): BatchResizeEvaluatePoolNodesRequest {
        this['pool_name'] = poolName;
        return this;
    }
    public set poolName(poolName: string  | undefined) {
        this['pool_name'] = poolName;
    }
    public get poolName(): string | undefined {
        return this['pool_name'];
    }
    public withBody(body: BatchResizeEvaluationPoolNodesRequestBody): BatchResizeEvaluatePoolNodesRequest {
        this['body'] = body;
        return this;
    }
}