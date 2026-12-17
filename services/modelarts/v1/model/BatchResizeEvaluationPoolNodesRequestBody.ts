import { NodeResizeEvaluationParams } from './NodeResizeEvaluationParams';
import { ResizeEvaluationNodeInfo } from './ResizeEvaluationNodeInfo';


export class BatchResizeEvaluationPoolNodesRequestBody {
    public nodes?: Array<ResizeEvaluationNodeInfo>;
    public source?: NodeResizeEvaluationParams;
    public constructor(nodes?: Array<ResizeEvaluationNodeInfo>, source?: NodeResizeEvaluationParams) { 
        this['nodes'] = nodes;
        this['source'] = source;
    }
    public withNodes(nodes: Array<ResizeEvaluationNodeInfo>): BatchResizeEvaluationPoolNodesRequestBody {
        this['nodes'] = nodes;
        return this;
    }
    public withSource(source: NodeResizeEvaluationParams): BatchResizeEvaluationPoolNodesRequestBody {
        this['source'] = source;
        return this;
    }
}