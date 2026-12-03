

export class ListOpsEvaluationTaskResultsRequestBody {
    public offset?: number;
    public limit?: number;
    public filters?: object;
    public constructor(offset?: number, limit?: number) { 
        this['offset'] = offset;
        this['limit'] = limit;
    }
    public withOffset(offset: number): ListOpsEvaluationTaskResultsRequestBody {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsEvaluationTaskResultsRequestBody {
        this['limit'] = limit;
        return this;
    }
    public withFilters(filters: object): ListOpsEvaluationTaskResultsRequestBody {
        this['filters'] = filters;
        return this;
    }
}