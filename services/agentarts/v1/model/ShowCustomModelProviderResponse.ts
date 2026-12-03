import { CoreModelProviderCredentialConfiguration } from './CoreModelProviderCredentialConfiguration';
import { CoreModelProviderOutboundNetworkConfiguration } from './CoreModelProviderOutboundNetworkConfiguration';
import { CoreModelProviderTag } from './CoreModelProviderTag';
import { CreateCustomModelProviderResponseBody } from './CreateCustomModelProviderResponseBody';
import { ShowCustomModelProviderGatewayDetails } from './ShowCustomModelProviderGatewayDetails';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCustomModelProviderResponse extends SdkResponse {
    public name?: string;
    private 'base_url'?: string;
    private 'credential_configuration'?: CoreModelProviderCredentialConfiguration;
    private 'network_configuration'?: CoreModelProviderOutboundNetworkConfiguration;
    public description?: string;
    public tags?: Array<CoreModelProviderTag>;
    public id?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public gateways?: Array<ShowCustomModelProviderGatewayDetails>;
    public constructor() { 
        super();
    }
    public withName(name: string): ShowCustomModelProviderResponse {
        this['name'] = name;
        return this;
    }
    public withBaseUrl(baseUrl: string): ShowCustomModelProviderResponse {
        this['base_url'] = baseUrl;
        return this;
    }
    public set baseUrl(baseUrl: string  | undefined) {
        this['base_url'] = baseUrl;
    }
    public get baseUrl(): string | undefined {
        return this['base_url'];
    }
    public withCredentialConfiguration(credentialConfiguration: CoreModelProviderCredentialConfiguration): ShowCustomModelProviderResponse {
        this['credential_configuration'] = credentialConfiguration;
        return this;
    }
    public set credentialConfiguration(credentialConfiguration: CoreModelProviderCredentialConfiguration  | undefined) {
        this['credential_configuration'] = credentialConfiguration;
    }
    public get credentialConfiguration(): CoreModelProviderCredentialConfiguration | undefined {
        return this['credential_configuration'];
    }
    public withNetworkConfiguration(networkConfiguration: CoreModelProviderOutboundNetworkConfiguration): ShowCustomModelProviderResponse {
        this['network_configuration'] = networkConfiguration;
        return this;
    }
    public set networkConfiguration(networkConfiguration: CoreModelProviderOutboundNetworkConfiguration  | undefined) {
        this['network_configuration'] = networkConfiguration;
    }
    public get networkConfiguration(): CoreModelProviderOutboundNetworkConfiguration | undefined {
        return this['network_configuration'];
    }
    public withDescription(description: string): ShowCustomModelProviderResponse {
        this['description'] = description;
        return this;
    }
    public withTags(tags: Array<CoreModelProviderTag>): ShowCustomModelProviderResponse {
        this['tags'] = tags;
        return this;
    }
    public withId(id: string): ShowCustomModelProviderResponse {
        this['id'] = id;
        return this;
    }
    public withCreatedAt(createdAt: Date): ShowCustomModelProviderResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): ShowCustomModelProviderResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withGateways(gateways: Array<ShowCustomModelProviderGatewayDetails>): ShowCustomModelProviderResponse {
        this['gateways'] = gateways;
        return this;
    }
}