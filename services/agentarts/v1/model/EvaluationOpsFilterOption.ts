import { EvaluationOpsFilters } from './EvaluationOpsFilters';


export class EvaluationOpsFilterOption {
    public filters?: EvaluationOpsFilters;
    public constructor() { 
    }
    public withFilters(filters: EvaluationOpsFilters): EvaluationOpsFilterOption {
        this['filters'] = filters;
        return this;
    }
}