import { BrowserProfileBasic } from './BrowserProfileBasic';
import { CoreToolsTag } from './CoreToolsTag';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCoreBrowserProfileResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    public description?: string;
    private 'last_saved_browser_id'?: string;
    private 'last_saved_browser_name'?: string;
    private 'last_saved_browser_session_id'?: string;
    private 'last_saved_browser_session_name'?: string;
    private 'last_saved_at'?: Date;
    public tags?: Array<CoreToolsTag>;
    private 'created_at'?: Date;
    public constructor() { 
        super();
    }
    public withId(id: string): CreateCoreBrowserProfileResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): CreateCoreBrowserProfileResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCoreBrowserProfileResponse {
        this['description'] = description;
        return this;
    }
    public withLastSavedBrowserId(lastSavedBrowserId: string): CreateCoreBrowserProfileResponse {
        this['last_saved_browser_id'] = lastSavedBrowserId;
        return this;
    }
    public set lastSavedBrowserId(lastSavedBrowserId: string  | undefined) {
        this['last_saved_browser_id'] = lastSavedBrowserId;
    }
    public get lastSavedBrowserId(): string | undefined {
        return this['last_saved_browser_id'];
    }
    public withLastSavedBrowserName(lastSavedBrowserName: string): CreateCoreBrowserProfileResponse {
        this['last_saved_browser_name'] = lastSavedBrowserName;
        return this;
    }
    public set lastSavedBrowserName(lastSavedBrowserName: string  | undefined) {
        this['last_saved_browser_name'] = lastSavedBrowserName;
    }
    public get lastSavedBrowserName(): string | undefined {
        return this['last_saved_browser_name'];
    }
    public withLastSavedBrowserSessionId(lastSavedBrowserSessionId: string): CreateCoreBrowserProfileResponse {
        this['last_saved_browser_session_id'] = lastSavedBrowserSessionId;
        return this;
    }
    public set lastSavedBrowserSessionId(lastSavedBrowserSessionId: string  | undefined) {
        this['last_saved_browser_session_id'] = lastSavedBrowserSessionId;
    }
    public get lastSavedBrowserSessionId(): string | undefined {
        return this['last_saved_browser_session_id'];
    }
    public withLastSavedBrowserSessionName(lastSavedBrowserSessionName: string): CreateCoreBrowserProfileResponse {
        this['last_saved_browser_session_name'] = lastSavedBrowserSessionName;
        return this;
    }
    public set lastSavedBrowserSessionName(lastSavedBrowserSessionName: string  | undefined) {
        this['last_saved_browser_session_name'] = lastSavedBrowserSessionName;
    }
    public get lastSavedBrowserSessionName(): string | undefined {
        return this['last_saved_browser_session_name'];
    }
    public withLastSavedAt(lastSavedAt: Date): CreateCoreBrowserProfileResponse {
        this['last_saved_at'] = lastSavedAt;
        return this;
    }
    public set lastSavedAt(lastSavedAt: Date  | undefined) {
        this['last_saved_at'] = lastSavedAt;
    }
    public get lastSavedAt(): Date | undefined {
        return this['last_saved_at'];
    }
    public withTags(tags: Array<CoreToolsTag>): CreateCoreBrowserProfileResponse {
        this['tags'] = tags;
        return this;
    }
    public withCreatedAt(createdAt: Date): CreateCoreBrowserProfileResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
}