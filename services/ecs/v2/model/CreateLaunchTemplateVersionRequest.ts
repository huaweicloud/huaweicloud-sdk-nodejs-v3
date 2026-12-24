import { CreateLaunchTemplateVersionRequestBody } from './CreateLaunchTemplateVersionRequestBody';


export class CreateLaunchTemplateVersionRequest {
    public body?: CreateLaunchTemplateVersionRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateLaunchTemplateVersionRequestBody): CreateLaunchTemplateVersionRequest {
        this['body'] = body;
        return this;
    }
}