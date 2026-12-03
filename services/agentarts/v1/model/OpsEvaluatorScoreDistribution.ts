import { OpsScoreCountItem } from './OpsScoreCountItem';


export class OpsEvaluatorScoreDistribution {
    private 'evaluator_id'?: string;
    private 'evaluator_name'?: string;
    public distrution?: Array<OpsScoreCountItem>;
    public constructor() { 
    }
    public withEvaluatorId(evaluatorId: string): OpsEvaluatorScoreDistribution {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withEvaluatorName(evaluatorName: string): OpsEvaluatorScoreDistribution {
        this['evaluator_name'] = evaluatorName;
        return this;
    }
    public set evaluatorName(evaluatorName: string  | undefined) {
        this['evaluator_name'] = evaluatorName;
    }
    public get evaluatorName(): string | undefined {
        return this['evaluator_name'];
    }
    public withDistrution(distrution: Array<OpsScoreCountItem>): OpsEvaluatorScoreDistribution {
        this['distrution'] = distrution;
        return this;
    }
}