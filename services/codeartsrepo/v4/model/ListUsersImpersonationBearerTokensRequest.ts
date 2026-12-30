

export class ListUsersImpersonationBearerTokensRequest {
    public state?: ListUsersImpersonationBearerTokensRequestStateEnum | string;
    public search?: string;
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withState(state: ListUsersImpersonationBearerTokensRequestStateEnum | string): ListUsersImpersonationBearerTokensRequest {
        this['state'] = state;
        return this;
    }
    public withSearch(search: string): ListUsersImpersonationBearerTokensRequest {
        this['search'] = search;
        return this;
    }
    public withOffset(offset: number): ListUsersImpersonationBearerTokensRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListUsersImpersonationBearerTokensRequest {
        this['limit'] = limit;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListUsersImpersonationBearerTokensRequestStateEnum {
    ALL = 'all',
    ACTIVE = 'active',
    INACTIVE = 'inactive'
}
