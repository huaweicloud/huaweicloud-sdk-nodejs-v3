import { DeleteOpsEvaluationTaskCustomLabelValues } from './DeleteOpsEvaluationTaskCustomLabelValues';


export class DeleteOpsEvaluationTaskCustomLabelValuesRequestBody {
    public records?: Array<DeleteOpsEvaluationTaskCustomLabelValues>;
    public constructor() { 
    }
    public withRecords(records: Array<DeleteOpsEvaluationTaskCustomLabelValues>): DeleteOpsEvaluationTaskCustomLabelValuesRequestBody {
        this['records'] = records;
        return this;
    }
}