import { CompareScoreStats } from './CompareScoreStats';


export class CompareTaskMetricsStat {
    private 'task_id'?: string;
    private 'ave_score'?: number;
    private 'ave_latency_s'?: number;
    private 'ave_input_token'?: number;
    private 'ave_output_token'?: number;
    private 'ave_total_token'?: number;
    private 'max_score'?: number;
    private 'max_latency_s'?: number;
    private 'max_input_token'?: number;
    private 'max_output_token'?: number;
    private 'max_total_token'?: number;
    private 'min_score'?: number;
    private 'min_latency_s'?: number;
    private 'min_input_token'?: number;
    private 'min_output_token'?: number;
    private 'min_total_token'?: number;
    private 'sum_score'?: number;
    private 'sum_latency_s'?: number;
    private 'sum_input_token'?: number;
    private 'sum_output_token'?: number;
    private 'sum_total_token'?: number;
    private 'score_stats'?: CompareScoreStats;
    public constructor() { 
    }
    public withTaskId(taskId: string): CompareTaskMetricsStat {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withAveScore(aveScore: number): CompareTaskMetricsStat {
        this['ave_score'] = aveScore;
        return this;
    }
    public set aveScore(aveScore: number  | undefined) {
        this['ave_score'] = aveScore;
    }
    public get aveScore(): number | undefined {
        return this['ave_score'];
    }
    public withAveLatencyS(aveLatencyS: number): CompareTaskMetricsStat {
        this['ave_latency_s'] = aveLatencyS;
        return this;
    }
    public set aveLatencyS(aveLatencyS: number  | undefined) {
        this['ave_latency_s'] = aveLatencyS;
    }
    public get aveLatencyS(): number | undefined {
        return this['ave_latency_s'];
    }
    public withAveInputToken(aveInputToken: number): CompareTaskMetricsStat {
        this['ave_input_token'] = aveInputToken;
        return this;
    }
    public set aveInputToken(aveInputToken: number  | undefined) {
        this['ave_input_token'] = aveInputToken;
    }
    public get aveInputToken(): number | undefined {
        return this['ave_input_token'];
    }
    public withAveOutputToken(aveOutputToken: number): CompareTaskMetricsStat {
        this['ave_output_token'] = aveOutputToken;
        return this;
    }
    public set aveOutputToken(aveOutputToken: number  | undefined) {
        this['ave_output_token'] = aveOutputToken;
    }
    public get aveOutputToken(): number | undefined {
        return this['ave_output_token'];
    }
    public withAveTotalToken(aveTotalToken: number): CompareTaskMetricsStat {
        this['ave_total_token'] = aveTotalToken;
        return this;
    }
    public set aveTotalToken(aveTotalToken: number  | undefined) {
        this['ave_total_token'] = aveTotalToken;
    }
    public get aveTotalToken(): number | undefined {
        return this['ave_total_token'];
    }
    public withMaxScore(maxScore: number): CompareTaskMetricsStat {
        this['max_score'] = maxScore;
        return this;
    }
    public set maxScore(maxScore: number  | undefined) {
        this['max_score'] = maxScore;
    }
    public get maxScore(): number | undefined {
        return this['max_score'];
    }
    public withMaxLatencyS(maxLatencyS: number): CompareTaskMetricsStat {
        this['max_latency_s'] = maxLatencyS;
        return this;
    }
    public set maxLatencyS(maxLatencyS: number  | undefined) {
        this['max_latency_s'] = maxLatencyS;
    }
    public get maxLatencyS(): number | undefined {
        return this['max_latency_s'];
    }
    public withMaxInputToken(maxInputToken: number): CompareTaskMetricsStat {
        this['max_input_token'] = maxInputToken;
        return this;
    }
    public set maxInputToken(maxInputToken: number  | undefined) {
        this['max_input_token'] = maxInputToken;
    }
    public get maxInputToken(): number | undefined {
        return this['max_input_token'];
    }
    public withMaxOutputToken(maxOutputToken: number): CompareTaskMetricsStat {
        this['max_output_token'] = maxOutputToken;
        return this;
    }
    public set maxOutputToken(maxOutputToken: number  | undefined) {
        this['max_output_token'] = maxOutputToken;
    }
    public get maxOutputToken(): number | undefined {
        return this['max_output_token'];
    }
    public withMaxTotalToken(maxTotalToken: number): CompareTaskMetricsStat {
        this['max_total_token'] = maxTotalToken;
        return this;
    }
    public set maxTotalToken(maxTotalToken: number  | undefined) {
        this['max_total_token'] = maxTotalToken;
    }
    public get maxTotalToken(): number | undefined {
        return this['max_total_token'];
    }
    public withMinScore(minScore: number): CompareTaskMetricsStat {
        this['min_score'] = minScore;
        return this;
    }
    public set minScore(minScore: number  | undefined) {
        this['min_score'] = minScore;
    }
    public get minScore(): number | undefined {
        return this['min_score'];
    }
    public withMinLatencyS(minLatencyS: number): CompareTaskMetricsStat {
        this['min_latency_s'] = minLatencyS;
        return this;
    }
    public set minLatencyS(minLatencyS: number  | undefined) {
        this['min_latency_s'] = minLatencyS;
    }
    public get minLatencyS(): number | undefined {
        return this['min_latency_s'];
    }
    public withMinInputToken(minInputToken: number): CompareTaskMetricsStat {
        this['min_input_token'] = minInputToken;
        return this;
    }
    public set minInputToken(minInputToken: number  | undefined) {
        this['min_input_token'] = minInputToken;
    }
    public get minInputToken(): number | undefined {
        return this['min_input_token'];
    }
    public withMinOutputToken(minOutputToken: number): CompareTaskMetricsStat {
        this['min_output_token'] = minOutputToken;
        return this;
    }
    public set minOutputToken(minOutputToken: number  | undefined) {
        this['min_output_token'] = minOutputToken;
    }
    public get minOutputToken(): number | undefined {
        return this['min_output_token'];
    }
    public withMinTotalToken(minTotalToken: number): CompareTaskMetricsStat {
        this['min_total_token'] = minTotalToken;
        return this;
    }
    public set minTotalToken(minTotalToken: number  | undefined) {
        this['min_total_token'] = minTotalToken;
    }
    public get minTotalToken(): number | undefined {
        return this['min_total_token'];
    }
    public withSumScore(sumScore: number): CompareTaskMetricsStat {
        this['sum_score'] = sumScore;
        return this;
    }
    public set sumScore(sumScore: number  | undefined) {
        this['sum_score'] = sumScore;
    }
    public get sumScore(): number | undefined {
        return this['sum_score'];
    }
    public withSumLatencyS(sumLatencyS: number): CompareTaskMetricsStat {
        this['sum_latency_s'] = sumLatencyS;
        return this;
    }
    public set sumLatencyS(sumLatencyS: number  | undefined) {
        this['sum_latency_s'] = sumLatencyS;
    }
    public get sumLatencyS(): number | undefined {
        return this['sum_latency_s'];
    }
    public withSumInputToken(sumInputToken: number): CompareTaskMetricsStat {
        this['sum_input_token'] = sumInputToken;
        return this;
    }
    public set sumInputToken(sumInputToken: number  | undefined) {
        this['sum_input_token'] = sumInputToken;
    }
    public get sumInputToken(): number | undefined {
        return this['sum_input_token'];
    }
    public withSumOutputToken(sumOutputToken: number): CompareTaskMetricsStat {
        this['sum_output_token'] = sumOutputToken;
        return this;
    }
    public set sumOutputToken(sumOutputToken: number  | undefined) {
        this['sum_output_token'] = sumOutputToken;
    }
    public get sumOutputToken(): number | undefined {
        return this['sum_output_token'];
    }
    public withSumTotalToken(sumTotalToken: number): CompareTaskMetricsStat {
        this['sum_total_token'] = sumTotalToken;
        return this;
    }
    public set sumTotalToken(sumTotalToken: number  | undefined) {
        this['sum_total_token'] = sumTotalToken;
    }
    public get sumTotalToken(): number | undefined {
        return this['sum_total_token'];
    }
    public withScoreStats(scoreStats: CompareScoreStats): CompareTaskMetricsStat {
        this['score_stats'] = scoreStats;
        return this;
    }
    public set scoreStats(scoreStats: CompareScoreStats  | undefined) {
        this['score_stats'] = scoreStats;
    }
    public get scoreStats(): CompareScoreStats | undefined {
        return this['score_stats'];
    }
}