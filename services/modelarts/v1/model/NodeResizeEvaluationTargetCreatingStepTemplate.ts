import { SuperCreatingStep } from './SuperCreatingStep';


export class NodeResizeEvaluationTargetCreatingStepTemplate {
    public flavor?: string;
    public creatingSteps?: Array<SuperCreatingStep>;
    public constructor(flavor?: string, creatingSteps?: Array<SuperCreatingStep>) { 
        this['flavor'] = flavor;
        this['creatingSteps'] = creatingSteps;
    }
    public withFlavor(flavor: string): NodeResizeEvaluationTargetCreatingStepTemplate {
        this['flavor'] = flavor;
        return this;
    }
    public withCreatingSteps(creatingSteps: Array<SuperCreatingStep>): NodeResizeEvaluationTargetCreatingStepTemplate {
        this['creatingSteps'] = creatingSteps;
        return this;
    }
}