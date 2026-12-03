import { CompareEvaluatorStat } from './CompareEvaluatorStat';


export class CompareScoreStats {
    public evaluators?: Array<CompareEvaluatorStat>;
    public constructor() { 
    }
    public withEvaluators(evaluators: Array<CompareEvaluatorStat>): CompareScoreStats {
        this['evaluators'] = evaluators;
        return this;
    }
}