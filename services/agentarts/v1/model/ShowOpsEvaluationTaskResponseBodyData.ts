import { OpsEvaluationTaskSummary } from './OpsEvaluationTaskSummary';
import { ShowOpsEvaluationTaskResponseBodyDataUsage } from './ShowOpsEvaluationTaskResponseBodyDataUsage';


export class ShowOpsEvaluationTaskResponseBodyData {
    public task?: OpsEvaluationTaskSummary;
    private 'avg_score'?: { [key: string]: string; };
    private 'fuzz_name'?: Array<string>;
    public usage?: ShowOpsEvaluationTaskResponseBodyDataUsage;
    public constructor() { 
    }
    public withTask(task: OpsEvaluationTaskSummary): ShowOpsEvaluationTaskResponseBodyData {
        this['task'] = task;
        return this;
    }
    public withAvgScore(avgScore: { [key: string]: string; }): ShowOpsEvaluationTaskResponseBodyData {
        this['avg_score'] = avgScore;
        return this;
    }
    public set avgScore(avgScore: { [key: string]: string; }  | undefined) {
        this['avg_score'] = avgScore;
    }
    public get avgScore(): { [key: string]: string; } | undefined {
        return this['avg_score'];
    }
    public withFuzzName(fuzzName: Array<string>): ShowOpsEvaluationTaskResponseBodyData {
        this['fuzz_name'] = fuzzName;
        return this;
    }
    public set fuzzName(fuzzName: Array<string>  | undefined) {
        this['fuzz_name'] = fuzzName;
    }
    public get fuzzName(): Array<string> | undefined {
        return this['fuzz_name'];
    }
    public withUsage(usage: ShowOpsEvaluationTaskResponseBodyDataUsage): ShowOpsEvaluationTaskResponseBodyData {
        this['usage'] = usage;
        return this;
    }
}