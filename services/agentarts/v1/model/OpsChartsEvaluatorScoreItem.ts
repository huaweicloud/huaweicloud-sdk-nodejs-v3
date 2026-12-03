

export class OpsChartsEvaluatorScoreItem {
    private 'evaluator_id'?: string;
    private 'evaluator_name'?: string;
    private 'sum_score'?: number;
    private 'min_score'?: number;
    private 'max_score'?: number;
    private 'avg_score'?: number;
    public constructor() { 
    }
    public withEvaluatorId(evaluatorId: string): OpsChartsEvaluatorScoreItem {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withEvaluatorName(evaluatorName: string): OpsChartsEvaluatorScoreItem {
        this['evaluator_name'] = evaluatorName;
        return this;
    }
    public set evaluatorName(evaluatorName: string  | undefined) {
        this['evaluator_name'] = evaluatorName;
    }
    public get evaluatorName(): string | undefined {
        return this['evaluator_name'];
    }
    public withSumScore(sumScore: number): OpsChartsEvaluatorScoreItem {
        this['sum_score'] = sumScore;
        return this;
    }
    public set sumScore(sumScore: number  | undefined) {
        this['sum_score'] = sumScore;
    }
    public get sumScore(): number | undefined {
        return this['sum_score'];
    }
    public withMinScore(minScore: number): OpsChartsEvaluatorScoreItem {
        this['min_score'] = minScore;
        return this;
    }
    public set minScore(minScore: number  | undefined) {
        this['min_score'] = minScore;
    }
    public get minScore(): number | undefined {
        return this['min_score'];
    }
    public withMaxScore(maxScore: number): OpsChartsEvaluatorScoreItem {
        this['max_score'] = maxScore;
        return this;
    }
    public set maxScore(maxScore: number  | undefined) {
        this['max_score'] = maxScore;
    }
    public get maxScore(): number | undefined {
        return this['max_score'];
    }
    public withAvgScore(avgScore: number): OpsChartsEvaluatorScoreItem {
        this['avg_score'] = avgScore;
        return this;
    }
    public set avgScore(avgScore: number  | undefined) {
        this['avg_score'] = avgScore;
    }
    public get avgScore(): number | undefined {
        return this['avg_score'];
    }
}