import { UserInfoObj } from './UserInfoObj';


export class EvaluationOpsTaskBaseInfo {
    private 'created_at'?: string;
    private 'start_at'?: string;
    private 'updated_at'?: string;
    private 'completed_at'?: string;
    private 'duration_seconds'?: number;
    private 'created_by'?: UserInfoObj;
    private 'started_by'?: UserInfoObj;
    public constructor() { 
    }
    public withCreatedAt(createdAt: string): EvaluationOpsTaskBaseInfo {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: string  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): string | undefined {
        return this['created_at'];
    }
    public withStartAt(startAt: string): EvaluationOpsTaskBaseInfo {
        this['start_at'] = startAt;
        return this;
    }
    public set startAt(startAt: string  | undefined) {
        this['start_at'] = startAt;
    }
    public get startAt(): string | undefined {
        return this['start_at'];
    }
    public withUpdatedAt(updatedAt: string): EvaluationOpsTaskBaseInfo {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: string  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): string | undefined {
        return this['updated_at'];
    }
    public withCompletedAt(completedAt: string): EvaluationOpsTaskBaseInfo {
        this['completed_at'] = completedAt;
        return this;
    }
    public set completedAt(completedAt: string  | undefined) {
        this['completed_at'] = completedAt;
    }
    public get completedAt(): string | undefined {
        return this['completed_at'];
    }
    public withDurationSeconds(durationSeconds: number): EvaluationOpsTaskBaseInfo {
        this['duration_seconds'] = durationSeconds;
        return this;
    }
    public set durationSeconds(durationSeconds: number  | undefined) {
        this['duration_seconds'] = durationSeconds;
    }
    public get durationSeconds(): number | undefined {
        return this['duration_seconds'];
    }
    public withCreatedBy(createdBy: UserInfoObj): EvaluationOpsTaskBaseInfo {
        this['created_by'] = createdBy;
        return this;
    }
    public set createdBy(createdBy: UserInfoObj  | undefined) {
        this['created_by'] = createdBy;
    }
    public get createdBy(): UserInfoObj | undefined {
        return this['created_by'];
    }
    public withStartedBy(startedBy: UserInfoObj): EvaluationOpsTaskBaseInfo {
        this['started_by'] = startedBy;
        return this;
    }
    public set startedBy(startedBy: UserInfoObj  | undefined) {
        this['started_by'] = startedBy;
    }
    public get startedBy(): UserInfoObj | undefined {
        return this['started_by'];
    }
}