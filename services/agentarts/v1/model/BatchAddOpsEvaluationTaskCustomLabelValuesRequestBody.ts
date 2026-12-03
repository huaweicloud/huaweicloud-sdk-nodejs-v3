import { AddOpsEvaluationTaskCustomLabelValuesRequestBody } from './AddOpsEvaluationTaskCustomLabelValuesRequestBody';


export class BatchAddOpsEvaluationTaskCustomLabelValuesRequestBody {
    public records?: Array<AddOpsEvaluationTaskCustomLabelValuesRequestBody>;
    public constructor() { 
    }
    public withRecords(records: Array<AddOpsEvaluationTaskCustomLabelValuesRequestBody>): BatchAddOpsEvaluationTaskCustomLabelValuesRequestBody {
        this['records'] = records;
        return this;
    }
}