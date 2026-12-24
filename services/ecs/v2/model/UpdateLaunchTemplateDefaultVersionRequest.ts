import { UpdateLaunchTemplateDefaultVersionRequestBody } from './UpdateLaunchTemplateDefaultVersionRequestBody';


export class UpdateLaunchTemplateDefaultVersionRequest {
    private 'launch_template_id'?: string;
    public body?: UpdateLaunchTemplateDefaultVersionRequestBody;
    public constructor(launchTemplateId?: string) { 
        this['launch_template_id'] = launchTemplateId;
    }
    public withLaunchTemplateId(launchTemplateId: string): UpdateLaunchTemplateDefaultVersionRequest {
        this['launch_template_id'] = launchTemplateId;
        return this;
    }
    public set launchTemplateId(launchTemplateId: string  | undefined) {
        this['launch_template_id'] = launchTemplateId;
    }
    public get launchTemplateId(): string | undefined {
        return this['launch_template_id'];
    }
    public withBody(body: UpdateLaunchTemplateDefaultVersionRequestBody): UpdateLaunchTemplateDefaultVersionRequest {
        this['body'] = body;
        return this;
    }
}