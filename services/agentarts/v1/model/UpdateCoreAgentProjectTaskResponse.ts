import { CoreAgentProjectTaskSubtask } from './CoreAgentProjectTaskSubtask';
import { CoreAgentProjectTaskSubtaskProgress } from './CoreAgentProjectTaskSubtaskProgress';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateCoreAgentProjectTaskResponse extends SdkResponse {
    private 'task_id'?: string;
    private 'agent_project_id'?: string;
    public name?: string;
    public description?: string;
    public status?: UpdateCoreAgentProjectTaskResponseStatusEnum | string;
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
    public withTaskId(taskId: string): UpdateCoreAgentProjectTaskResponse {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withAgentProjectId(agentProjectId: string): UpdateCoreAgentProjectTaskResponse {
        this['agent_project_id'] = agentProjectId;
        return this;
    }
    public set agentProjectId(agentProjectId: string  | undefined) {
        this['agent_project_id'] = agentProjectId;
    }
    public get agentProjectId(): string | undefined {
        return this['agent_project_id'];
    }
    public withName(name: string): UpdateCoreAgentProjectTaskResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateCoreAgentProjectTaskResponse {
        this['description'] = description;
        return this;
    }
    public withStatus(status: UpdateCoreAgentProjectTaskResponseStatusEnum | string): UpdateCoreAgentProjectTaskResponse {
        this['status'] = status;
        return this;
    }
    public withAbnormalReason(abnormalReason: string): UpdateCoreAgentProjectTaskResponse {
        this['abnormal_reason'] = abnormalReason;
        return this;
    }
    public set abnormalReason(abnormalReason: string  | undefined) {
        this['abnormal_reason'] = abnormalReason;
    }
    public get abnormalReason(): string | undefined {
        return this['abnormal_reason'];
    }
    public withSubtasks(subtasks: Array<CoreAgentProjectTaskSubtask>): UpdateCoreAgentProjectTaskResponse {
        this['subtasks'] = subtasks;
        return this;
    }
    public withSubtaskProgress(subtaskProgress: CoreAgentProjectTaskSubtaskProgress): UpdateCoreAgentProjectTaskResponse {
        this['subtask_progress'] = subtaskProgress;
        return this;
    }
    public set subtaskProgress(subtaskProgress: CoreAgentProjectTaskSubtaskProgress  | undefined) {
        this['subtask_progress'] = subtaskProgress;
    }
    public get subtaskProgress(): CoreAgentProjectTaskSubtaskProgress | undefined {
        return this['subtask_progress'];
    }
    public withMetadata(metadata: { [key: string]: string; }): UpdateCoreAgentProjectTaskResponse {
        this['metadata'] = metadata;
        return this;
    }
    public withCreatedBy(createdBy: string): UpdateCoreAgentProjectTaskResponse {
        this['created_by'] = createdBy;
        return this;
    }
    public set createdBy(createdBy: string  | undefined) {
        this['created_by'] = createdBy;
    }
    public get createdBy(): string | undefined {
        return this['created_by'];
    }
    public withCreatedAt(createdAt: Date): UpdateCoreAgentProjectTaskResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): UpdateCoreAgentProjectTaskResponse {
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
export enum UpdateCoreAgentProjectTaskResponseStatusEnum {
    RUNNING = 'RUNNING',
    ABNORMAL = 'ABNORMAL',
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED',
    STOPPED = 'STOPPED'
}
