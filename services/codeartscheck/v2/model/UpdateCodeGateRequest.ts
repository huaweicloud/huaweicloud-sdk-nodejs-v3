import { UpdateCodeGateRequestBody } from './UpdateCodeGateRequestBody';


export class UpdateCodeGateRequest {
    private 'X-Language'?: string;
    public operator?: string;
    public body?: UpdateCodeGateRequestBody;
    public constructor() { 
    }
    public withXLanguage(xLanguage: string): UpdateCodeGateRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): string | undefined {
        return this['X-Language'];
    }
    public withOperator(operator: string): UpdateCodeGateRequest {
        this['operator'] = operator;
        return this;
    }
    public withBody(body: UpdateCodeGateRequestBody): UpdateCodeGateRequest {
        this['body'] = body;
        return this;
    }
}