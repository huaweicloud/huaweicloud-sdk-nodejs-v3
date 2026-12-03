import { AddOpsEvaluationTaskCustomLabelsRequestBody } from './AddOpsEvaluationTaskCustomLabelsRequestBody';


export class BatchAddOpsEvaluationTaskCustomLabelsRequestBody {
    public records?: Array<AddOpsEvaluationTaskCustomLabelsRequestBody>;
    public constructor() { 
    }
    public withRecords(records: Array<AddOpsEvaluationTaskCustomLabelsRequestBody>): BatchAddOpsEvaluationTaskCustomLabelsRequestBody {
        this['records'] = records;
        return this;
    }
}