import { TokenParams } from './TokenParams';


export class CreateUsersImpersonationBearerTokenRequest {
    public body?: TokenParams;
    public constructor() { 
    }
    public withBody(body: TokenParams): CreateUsersImpersonationBearerTokenRequest {
        this['body'] = body;
        return this;
    }
}