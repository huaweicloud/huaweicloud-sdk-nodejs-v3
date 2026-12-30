
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateUsersImpersonationBearerTokenResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    public revoked?: boolean;
    private 'created_at'?: string;
    public scopes?: string;
    public active?: boolean;
    private 'expires_at'?: string;
    public impersonation?: boolean;
    public token?: string;
    public description?: string;
    public constructor() { 
        super();
    }
    public withId(id: string): CreateUsersImpersonationBearerTokenResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): CreateUsersImpersonationBearerTokenResponse {
        this['name'] = name;
        return this;
    }
    public withRevoked(revoked: boolean): CreateUsersImpersonationBearerTokenResponse {
        this['revoked'] = revoked;
        return this;
    }
    public withCreatedAt(createdAt: string): CreateUsersImpersonationBearerTokenResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: string  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): string | undefined {
        return this['created_at'];
    }
    public withScopes(scopes: string): CreateUsersImpersonationBearerTokenResponse {
        this['scopes'] = scopes;
        return this;
    }
    public withActive(active: boolean): CreateUsersImpersonationBearerTokenResponse {
        this['active'] = active;
        return this;
    }
    public withExpiresAt(expiresAt: string): CreateUsersImpersonationBearerTokenResponse {
        this['expires_at'] = expiresAt;
        return this;
    }
    public set expiresAt(expiresAt: string  | undefined) {
        this['expires_at'] = expiresAt;
    }
    public get expiresAt(): string | undefined {
        return this['expires_at'];
    }
    public withImpersonation(impersonation: boolean): CreateUsersImpersonationBearerTokenResponse {
        this['impersonation'] = impersonation;
        return this;
    }
    public withToken(token: string): CreateUsersImpersonationBearerTokenResponse {
        this['token'] = token;
        return this;
    }
    public withDescription(description: string): CreateUsersImpersonationBearerTokenResponse {
        this['description'] = description;
        return this;
    }
}