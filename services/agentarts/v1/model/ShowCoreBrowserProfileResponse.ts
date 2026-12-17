import { BrowserProfileBasic } from './BrowserProfileBasic';
import { CoreToolsTag } from './CoreToolsTag';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCoreBrowserProfileResponse extends SdkResponse {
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
    public withId(id: string): ShowCoreBrowserProfileResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): ShowCoreBrowserProfileResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): ShowCoreBrowserProfileResponse {
        this['description'] = description;
        return this;
    }
    public withLastSavedBrowserId(lastSavedBrowserId: string): ShowCoreBrowserProfileResponse {
        this['last_saved_browser_id'] = lastSavedBrowserId;
        return this;
    }
    public set lastSavedBrowserId(lastSavedBrowserId: string  | undefined) {
        this['last_saved_browser_id'] = lastSavedBrowserId;
    }
    public get lastSavedBrowserId(): string | undefined {
        return this['last_saved_browser_id'];
    }
    public withLastSavedBrowserName(lastSavedBrowserName: string): ShowCoreBrowserProfileResponse {
        this['last_saved_browser_name'] = lastSavedBrowserName;
        return this;
    }
    public set lastSavedBrowserName(lastSavedBrowserName: string  | undefined) {
        this['last_saved_browser_name'] = lastSavedBrowserName;
    }
    public get lastSavedBrowserName(): string | undefined {
        return this['last_saved_browser_name'];
    }
    public withLastSavedBrowserSessionId(lastSavedBrowserSessionId: string): ShowCoreBrowserProfileResponse {
        this['last_saved_browser_session_id'] = lastSavedBrowserSessionId;
        return this;
    }
    public set lastSavedBrowserSessionId(lastSavedBrowserSessionId: string  | undefined) {
        this['last_saved_browser_session_id'] = lastSavedBrowserSessionId;
    }
    public get lastSavedBrowserSessionId(): string | undefined {
        return this['last_saved_browser_session_id'];
    }
    public withLastSavedBrowserSessionName(lastSavedBrowserSessionName: string): ShowCoreBrowserProfileResponse {
        this['last_saved_browser_session_name'] = lastSavedBrowserSessionName;
        return this;
    }
    public set lastSavedBrowserSessionName(lastSavedBrowserSessionName: string  | undefined) {
        this['last_saved_browser_session_name'] = lastSavedBrowserSessionName;
    }
    public get lastSavedBrowserSessionName(): string | undefined {
        return this['last_saved_browser_session_name'];
    }
    public withLastSavedAt(lastSavedAt: Date): ShowCoreBrowserProfileResponse {
        this['last_saved_at'] = lastSavedAt;
        return this;
    }
    public set lastSavedAt(lastSavedAt: Date  | undefined) {
        this['last_saved_at'] = lastSavedAt;
    }
    public get lastSavedAt(): Date | undefined {
        return this['last_saved_at'];
    }
    public withTags(tags: Array<CoreToolsTag>): ShowCoreBrowserProfileResponse {
        this['tags'] = tags;
        return this;
    }
    public withCreatedAt(createdAt: Date): ShowCoreBrowserProfileResponse {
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