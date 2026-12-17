import { Metadata } from './Metadata';
import { PageInfo } from './PageInfo';
import { PageLink } from './PageLink';
import { PrivateZoneResp } from './PrivateZoneResp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListPrivateZonesResponse extends SdkResponse {
    public links?: PageLink;
    public metadata?: Metadata;
    public zones?: Array<PrivateZoneResp>;
    private 'page_info'?: PageInfo;
    public constructor() { 
        super();
    }
    public withLinks(links: PageLink): ListPrivateZonesResponse {
        this['links'] = links;
        return this;
    }
    public withMetadata(metadata: Metadata): ListPrivateZonesResponse {
        this['metadata'] = metadata;
        return this;
    }
    public withZones(zones: Array<PrivateZoneResp>): ListPrivateZonesResponse {
        this['zones'] = zones;
        return this;
    }
    public withPageInfo(pageInfo: PageInfo): ListPrivateZonesResponse {
        this['page_info'] = pageInfo;
        return this;
    }
    public set pageInfo(pageInfo: PageInfo  | undefined) {
        this['page_info'] = pageInfo;
    }
    public get pageInfo(): PageInfo | undefined {
        return this['page_info'];
    }
}