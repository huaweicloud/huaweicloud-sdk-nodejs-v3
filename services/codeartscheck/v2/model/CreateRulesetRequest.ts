import { Ruleset } from './Ruleset';


export class CreateRulesetRequest {
    private 'X-Language'?: string;
    public body?: Ruleset;
    public constructor() { 
    }
    public withXLanguage(xLanguage: string): CreateRulesetRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): string | undefined {
        return this['X-Language'];
    }
    public withBody(body: Ruleset): CreateRulesetRequest {
        this['body'] = body;
        return this;
    }
}