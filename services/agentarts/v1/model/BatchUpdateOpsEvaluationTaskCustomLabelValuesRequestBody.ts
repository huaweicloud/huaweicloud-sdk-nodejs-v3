import { UpdateOpsEvaluationTaskCustomLabelValuesRequestBody } from './UpdateOpsEvaluationTaskCustomLabelValuesRequestBody';


export class BatchUpdateOpsEvaluationTaskCustomLabelValuesRequestBody {
    public records?: Array<UpdateOpsEvaluationTaskCustomLabelValuesRequestBody>;
    public constructor(records?: Array<UpdateOpsEvaluationTaskCustomLabelValuesRequestBody>) { 
        this['records'] = records;
    }
    public withRecords(records: Array<UpdateOpsEvaluationTaskCustomLabelValuesRequestBody>): BatchUpdateOpsEvaluationTaskCustomLabelValuesRequestBody {
        this['records'] = records;
        return this;
    }
}