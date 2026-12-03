import { ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus } from './ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus';
import { OpsEvaluationTaskSummary } from './OpsEvaluationTaskSummary';


export class ListOpsEvaluationTasksResponseBodyData {
    public total?: number;
    public items?: Array<OpsEvaluationTaskSummary>;
    private 'avg_score'?: { [key: string]: string; };
    private 'total_task_status'?: ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus;
    public constructor() { 
    }
    public withTotal(total: number): ListOpsEvaluationTasksResponseBodyData {
        this['total'] = total;
        return this;
    }
    public withItems(items: Array<OpsEvaluationTaskSummary>): ListOpsEvaluationTasksResponseBodyData {
        this['items'] = items;
        return this;
    }
    public withAvgScore(avgScore: { [key: string]: string; }): ListOpsEvaluationTasksResponseBodyData {
        this['avg_score'] = avgScore;
        return this;
    }
    public set avgScore(avgScore: { [key: string]: string; }  | undefined) {
        this['avg_score'] = avgScore;
    }
    public get avgScore(): { [key: string]: string; } | undefined {
        return this['avg_score'];
    }
    public withTotalTaskStatus(totalTaskStatus: ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus): ListOpsEvaluationTasksResponseBodyData {
        this['total_task_status'] = totalTaskStatus;
        return this;
    }
    public set totalTaskStatus(totalTaskStatus: ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus  | undefined) {
        this['total_task_status'] = totalTaskStatus;
    }
    public get totalTaskStatus(): ListOpsEvaluationTasksResponseBodyDataTotalTaskStatus | undefined {
        return this['total_task_status'];
    }
}