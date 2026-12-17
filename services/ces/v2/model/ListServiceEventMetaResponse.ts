import { SystemEvent } from './SystemEvent';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListServiceEventMetaResponse extends SdkResponse {
    private 'system_events'?: Array<SystemEvent>;
    public count?: number;
    public constructor() { 
        super();
    }
    public withSystemEvents(systemEvents: Array<SystemEvent>): ListServiceEventMetaResponse {
        this['system_events'] = systemEvents;
        return this;
    }
    public set systemEvents(systemEvents: Array<SystemEvent>  | undefined) {
        this['system_events'] = systemEvents;
    }
    public get systemEvents(): Array<SystemEvent> | undefined {
        return this['system_events'];
    }
    public withCount(count: number): ListServiceEventMetaResponse {
        this['count'] = count;
        return this;
    }
}