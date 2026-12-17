import { NodeResizeEvaluationTargetCreatingStepTemplate } from './NodeResizeEvaluationTargetCreatingStepTemplate';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchResizeEvaluatePoolNodesResponse extends SdkResponse {
    public targets?: Array<NodeResizeEvaluationTargetCreatingStepTemplate>;
    public constructor() { 
        super();
    }
    public withTargets(targets: Array<NodeResizeEvaluationTargetCreatingStepTemplate>): BatchResizeEvaluatePoolNodesResponse {
        this['targets'] = targets;
        return this;
    }
}