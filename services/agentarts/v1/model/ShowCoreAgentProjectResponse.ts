import { CoreAgentProjectBoundAgentItem } from './CoreAgentProjectBoundAgentItem';
import { CoreRunTagItemResp } from './CoreRunTagItemResp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCoreAgentProjectResponse extends SdkResponse {
    private 'agent_project_id'?: string;
    public name?: string;
    public description?: string;
    public tags?: Array<CoreRunTagItemResp>;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public agents?: Array<CoreAgentProjectBoundAgentItem>;
    private 'registry_id'?: string;
    private 'coordinator_agent_id'?: string;
    private 'knowledge_base_ids'?: Array<string>;
    private 'memory_ids'?: Array<string>;
    public constructor() { 
        super();
    }
    public withAgentProjectId(agentProjectId: string): ShowCoreAgentProjectResponse {
        this['agent_project_id'] = agentProjectId;
        return this;
    }
    public set agentProjectId(agentProjectId: string  | undefined) {
        this['agent_project_id'] = agentProjectId;
    }
    public get agentProjectId(): string | undefined {
        return this['agent_project_id'];
    }
    public withName(name: string): ShowCoreAgentProjectResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): ShowCoreAgentProjectResponse {
        this['description'] = description;
        return this;
    }
    public withTags(tags: Array<CoreRunTagItemResp>): ShowCoreAgentProjectResponse {
        this['tags'] = tags;
        return this;
    }
    public withCreatedAt(createdAt: Date): ShowCoreAgentProjectResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): ShowCoreAgentProjectResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withAgents(agents: Array<CoreAgentProjectBoundAgentItem>): ShowCoreAgentProjectResponse {
        this['agents'] = agents;
        return this;
    }
    public withRegistryId(registryId: string): ShowCoreAgentProjectResponse {
        this['registry_id'] = registryId;
        return this;
    }
    public set registryId(registryId: string  | undefined) {
        this['registry_id'] = registryId;
    }
    public get registryId(): string | undefined {
        return this['registry_id'];
    }
    public withCoordinatorAgentId(coordinatorAgentId: string): ShowCoreAgentProjectResponse {
        this['coordinator_agent_id'] = coordinatorAgentId;
        return this;
    }
    public set coordinatorAgentId(coordinatorAgentId: string  | undefined) {
        this['coordinator_agent_id'] = coordinatorAgentId;
    }
    public get coordinatorAgentId(): string | undefined {
        return this['coordinator_agent_id'];
    }
    public withKnowledgeBaseIds(knowledgeBaseIds: Array<string>): ShowCoreAgentProjectResponse {
        this['knowledge_base_ids'] = knowledgeBaseIds;
        return this;
    }
    public set knowledgeBaseIds(knowledgeBaseIds: Array<string>  | undefined) {
        this['knowledge_base_ids'] = knowledgeBaseIds;
    }
    public get knowledgeBaseIds(): Array<string> | undefined {
        return this['knowledge_base_ids'];
    }
    public withMemoryIds(memoryIds: Array<string>): ShowCoreAgentProjectResponse {
        this['memory_ids'] = memoryIds;
        return this;
    }
    public set memoryIds(memoryIds: Array<string>  | undefined) {
        this['memory_ids'] = memoryIds;
    }
    public get memoryIds(): Array<string> | undefined {
        return this['memory_ids'];
    }
}