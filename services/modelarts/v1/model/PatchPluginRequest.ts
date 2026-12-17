import { PatchPluginRequestBody } from './PatchPluginRequestBody';


export class PatchPluginRequest {
    private 'pool_name'?: string;
    private 'template_name'?: string;
    public body?: PatchPluginRequestBody;
    public constructor(poolName?: string, templateName?: string) { 
        this['pool_name'] = poolName;
        this['template_name'] = templateName;
    }
    public withPoolName(poolName: string): PatchPluginRequest {
        this['pool_name'] = poolName;
        return this;
    }
    public set poolName(poolName: string  | undefined) {
        this['pool_name'] = poolName;
    }
    public get poolName(): string | undefined {
        return this['pool_name'];
    }
    public withTemplateName(templateName: string): PatchPluginRequest {
        this['template_name'] = templateName;
        return this;
    }
    public set templateName(templateName: string  | undefined) {
        this['template_name'] = templateName;
    }
    public get templateName(): string | undefined {
        return this['template_name'];
    }
    public withBody(body: PatchPluginRequestBody): PatchPluginRequest {
        this['body'] = body;
        return this;
    }
}