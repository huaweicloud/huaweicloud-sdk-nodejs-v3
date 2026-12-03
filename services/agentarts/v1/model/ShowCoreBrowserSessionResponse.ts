import { ToolSessionBasic } from './ToolSessionBasic';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCoreBrowserSessionResponse extends SdkResponse {
    private 'session_id'?: string;
    private 'session_name'?: string;
    public status?: string;
    private 'created_at'?: string;
    private 'updated_at'?: string;
    private 'proxy_configuration'?: string;
    private 'profile_id'?: string;
    public constructor() { 
        super();
    }
    public withSessionId(sessionId: string): ShowCoreBrowserSessionResponse {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withSessionName(sessionName: string): ShowCoreBrowserSessionResponse {
        this['session_name'] = sessionName;
        return this;
    }
    public set sessionName(sessionName: string  | undefined) {
        this['session_name'] = sessionName;
    }
    public get sessionName(): string | undefined {
        return this['session_name'];
    }
    public withStatus(status: string): ShowCoreBrowserSessionResponse {
        this['status'] = status;
        return this;
    }
    public withCreatedAt(createdAt: string): ShowCoreBrowserSessionResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: string  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): string | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: string): ShowCoreBrowserSessionResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: string  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): string | undefined {
        return this['updated_at'];
    }
    public withProxyConfiguration(proxyConfiguration: string): ShowCoreBrowserSessionResponse {
        this['proxy_configuration'] = proxyConfiguration;
        return this;
    }
    public set proxyConfiguration(proxyConfiguration: string  | undefined) {
        this['proxy_configuration'] = proxyConfiguration;
    }
    public get proxyConfiguration(): string | undefined {
        return this['proxy_configuration'];
    }
    public withProfileId(profileId: string): ShowCoreBrowserSessionResponse {
        this['profile_id'] = profileId;
        return this;
    }
    public set profileId(profileId: string  | undefined) {
        this['profile_id'] = profileId;
    }
    public get profileId(): string | undefined {
        return this['profile_id'];
    }
}