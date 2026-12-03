import { EvaluationOpsCreatedBy } from './EvaluationOpsCreatedBy';
import { EvaluationOpsUpdatedBy } from './EvaluationOpsUpdatedBy';


export class OpsEvaluatorBaseInfo {
    private 'created_at'?: string;
    private 'created_by'?: EvaluationOpsCreatedBy;
    private 'updated_at'?: string;
    private 'updated_by'?: EvaluationOpsUpdatedBy;
    public constructor() { 
    }
    public withCreatedAt(createdAt: string): OpsEvaluatorBaseInfo {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: string  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): string | undefined {
        return this['created_at'];
    }
    public withCreatedBy(createdBy: EvaluationOpsCreatedBy): OpsEvaluatorBaseInfo {
        this['created_by'] = createdBy;
        return this;
    }
    public set createdBy(createdBy: EvaluationOpsCreatedBy  | undefined) {
        this['created_by'] = createdBy;
    }
    public get createdBy(): EvaluationOpsCreatedBy | undefined {
        return this['created_by'];
    }
    public withUpdatedAt(updatedAt: string): OpsEvaluatorBaseInfo {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: string  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): string | undefined {
        return this['updated_at'];
    }
    public withUpdatedBy(updatedBy: EvaluationOpsUpdatedBy): OpsEvaluatorBaseInfo {
        this['updated_by'] = updatedBy;
        return this;
    }
    public set updatedBy(updatedBy: EvaluationOpsUpdatedBy  | undefined) {
        this['updated_by'] = updatedBy;
    }
    public get updatedBy(): EvaluationOpsUpdatedBy | undefined {
        return this['updated_by'];
    }
}