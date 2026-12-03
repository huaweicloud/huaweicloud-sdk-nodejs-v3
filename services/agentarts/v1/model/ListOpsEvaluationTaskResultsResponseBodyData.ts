import { OpsEvaluationTaskResultItem } from './OpsEvaluationTaskResultItem';


export class ListOpsEvaluationTaskResultsResponseBodyData {
    public total?: number;
    public items?: Array<OpsEvaluationTaskResultItem>;
    public constructor() { 
    }
    public withTotal(total: number): ListOpsEvaluationTaskResultsResponseBodyData {
        this['total'] = total;
        return this;
    }
    public withItems(items: Array<OpsEvaluationTaskResultItem>): ListOpsEvaluationTaskResultsResponseBodyData {
        this['items'] = items;
        return this;
    }
}