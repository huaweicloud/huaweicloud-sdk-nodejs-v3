import { OpsEvaluatorScoreDistribution } from './OpsEvaluatorScoreDistribution';


export class OpsScoreDistributionData {
    private 'evaluator_distrution_info'?: Array<OpsEvaluatorScoreDistribution>;
    public constructor() { 
    }
    public withEvaluatorDistrutionInfo(evaluatorDistrutionInfo: Array<OpsEvaluatorScoreDistribution>): OpsScoreDistributionData {
        this['evaluator_distrution_info'] = evaluatorDistrutionInfo;
        return this;
    }
    public set evaluatorDistrutionInfo(evaluatorDistrutionInfo: Array<OpsEvaluatorScoreDistribution>  | undefined) {
        this['evaluator_distrution_info'] = evaluatorDistrutionInfo;
    }
    public get evaluatorDistrutionInfo(): Array<OpsEvaluatorScoreDistribution> | undefined {
        return this['evaluator_distrution_info'];
    }
}