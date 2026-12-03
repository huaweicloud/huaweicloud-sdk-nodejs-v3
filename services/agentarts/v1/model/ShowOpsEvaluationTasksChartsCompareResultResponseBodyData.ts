import { CompareTaskMetricsStat } from './CompareTaskMetricsStat';


export class ShowOpsEvaluationTasksChartsCompareResultResponseBodyData {
    private 'task_metrics_stats'?: Array<CompareTaskMetricsStat>;
    public constructor() { 
    }
    public withTaskMetricsStats(taskMetricsStats: Array<CompareTaskMetricsStat>): ShowOpsEvaluationTasksChartsCompareResultResponseBodyData {
        this['task_metrics_stats'] = taskMetricsStats;
        return this;
    }
    public set taskMetricsStats(taskMetricsStats: Array<CompareTaskMetricsStat>  | undefined) {
        this['task_metrics_stats'] = taskMetricsStats;
    }
    public get taskMetricsStats(): Array<CompareTaskMetricsStat> | undefined {
        return this['task_metrics_stats'];
    }
}