import { SuperCreatingStep } from './SuperCreatingStep';


export class NodeResizeEvaluationParams {
    public nodePool?: string;
    public flavor?: string;
    public creatingStep?: SuperCreatingStep;
    public constructor() { 
    }
    public withNodePool(nodePool: string): NodeResizeEvaluationParams {
        this['nodePool'] = nodePool;
        return this;
    }
    public withFlavor(flavor: string): NodeResizeEvaluationParams {
        this['flavor'] = flavor;
        return this;
    }
    public withCreatingStep(creatingStep: SuperCreatingStep): NodeResizeEvaluationParams {
        this['creatingStep'] = creatingStep;
        return this;
    }
}