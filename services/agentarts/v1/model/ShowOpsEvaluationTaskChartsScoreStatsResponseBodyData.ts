import { OpsChartsEvaluatorScoreItem } from './OpsChartsEvaluatorScoreItem';


export class ShowOpsEvaluationTaskChartsScoreStatsResponseBodyData {
    public evaluators?: Array<OpsChartsEvaluatorScoreItem>;
    public constructor() { 
    }
    public withEvaluators(evaluators: Array<OpsChartsEvaluatorScoreItem>): ShowOpsEvaluationTaskChartsScoreStatsResponseBodyData {
        this['evaluators'] = evaluators;
        return this;
    }
}