import { EvaluationOpsUserInfo } from './EvaluationOpsUserInfo';


export class OpsBaseInfo {
    private 'created_time'?: string;
    private 'updated_time'?: string;
    private 'created_by'?: EvaluationOpsUserInfo;
    private 'updated_by'?: EvaluationOpsUserInfo;
    public constructor() { 
    }
    public withCreatedTime(createdTime: string): OpsBaseInfo {
        this['created_time'] = createdTime;
        return this;
    }
    public set createdTime(createdTime: string  | undefined) {
        this['created_time'] = createdTime;
    }
    public get createdTime(): string | undefined {
        return this['created_time'];
    }
    public withUpdatedTime(updatedTime: string): OpsBaseInfo {
        this['updated_time'] = updatedTime;
        return this;
    }
    public set updatedTime(updatedTime: string  | undefined) {
        this['updated_time'] = updatedTime;
    }
    public get updatedTime(): string | undefined {
        return this['updated_time'];
    }
    public withCreatedBy(createdBy: EvaluationOpsUserInfo): OpsBaseInfo {
        this['created_by'] = createdBy;
        return this;
    }
    public set createdBy(createdBy: EvaluationOpsUserInfo  | undefined) {
        this['created_by'] = createdBy;
    }
    public get createdBy(): EvaluationOpsUserInfo | undefined {
        return this['created_by'];
    }
    public withUpdatedBy(updatedBy: EvaluationOpsUserInfo): OpsBaseInfo {
        this['updated_by'] = updatedBy;
        return this;
    }
    public set updatedBy(updatedBy: EvaluationOpsUserInfo  | undefined) {
        this['updated_by'] = updatedBy;
    }
    public get updatedBy(): EvaluationOpsUserInfo | undefined {
        return this['updated_by'];
    }
}