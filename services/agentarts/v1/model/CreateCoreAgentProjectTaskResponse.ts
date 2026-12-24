import { CoreAgentProjectTaskSubtask } from './CoreAgentProjectTaskSubtask';
import { CoreAgentProjectTaskSubtaskProgress } from './CoreAgentProjectTaskSubtaskProgress';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCoreAgentProjectTaskResponse extends SdkResponse {
    private 'task_id'?: string;
    private 'agent_project_id'?: string;
    public name?: string;
    public description?: string;
    public status?: CreateCoreAgentProjectTaskResponseStatusEnum | string;
    private 'abnormal_reason'?: string;
    public subtasks?: Array<CoreAgentProjectTaskSubtask>;
    private 'subtask_progress'?: CoreAgentProjectTaskSubtaskProgress;
    public metadata?: { [key: string]: string; };
    private 'created_by'?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor() { 
        super();
    }
    public withTaskId(taskId: string): CreateCoreAgentProjectTaskResponse {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withAgentProjectId(agentProjectId: string): CreateCoreAgentProjectTaskResponse {
        this['agent_project_id'] = agentProjectId;
        return this;
    }
    public set agentProjectId(agentProjectId: string  | undefined) {
        this['agent_project_id'] = agentProjectId;
    }
    public get agentProjectId(): string | undefined {
        return this['agent_project_id'];
    }
    public withName(name: string): CreateCoreAgentProjectTaskResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCoreAgentProjectTaskResponse {
        this['description'] = description;
        return this;
    }
    public withStatus(status: CreateCoreAgentProjectTaskResponseStatusEnum | string): CreateCoreAgentProjectTaskResponse {
        this['status'] = status;
        return this;
    }
    public withAbnormalReason(abnormalReason: string): CreateCoreAgentProjectTaskResponse {
        this['abnormal_reason'] = abnormalReason;
        return this;
    }
    public set abnormalReason(abnormalReason: string  | undefined) {
        this['abnormal_reason'] = abnormalReason;
    }
    public get abnormalReason(): string | undefined {
        return this['abnormal_reason'];
    }
    public withSubtasks(subtasks: Array<CoreAgentProjectTaskSubtask>): CreateCoreAgentProjectTaskResponse {
        this['subtasks'] = subtasks;
        return this;
    }
    public withSubtaskProgress(subtaskProgress: CoreAgentProjectTaskSubtaskProgress): CreateCoreAgentProjectTaskResponse {
        this['subtask_progress'] = subtaskProgress;
        return this;
    }
    public set subtaskProgress(subtaskProgress: CoreAgentProjectTaskSubtaskProgress  | undefined) {
        this['subtask_progress'] = subtaskProgress;
    }
    public get subtaskProgress(): CoreAgentProjectTaskSubtaskProgress | undefined {
        return this['subtask_progress'];
    }
    public withMetadata(metadata: { [key: string]: string; }): CreateCoreAgentProjectTaskResponse {
        this['metadata'] = metadata;
        return this;
    }
    public withCreatedBy(createdBy: string): CreateCoreAgentProjectTaskResponse {
        this['created_by'] = createdBy;
        return this;
    }
    public set createdBy(createdBy: string  | undefined) {
        this['created_by'] = createdBy;
    }
    public get createdBy(): string | undefined {
        return this['created_by'];
    }
    public withCreatedAt(createdAt: Date): CreateCoreAgentProjectTaskResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CreateCoreAgentProjectTaskResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCoreAgentProjectTaskResponseStatusEnum {
    RUNNING = 'RUNNING',
    ABNORMAL = 'ABNORMAL',
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED',
    STOPPED = 'STOPPED'
}
