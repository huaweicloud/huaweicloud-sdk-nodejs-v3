import { TemplateData } from './TemplateData';


export class CreateLaunchTemplateVersionRequestBodyLaunchTemplateVersion {
    private 'template_data'?: TemplateData;
    private 'version_description'?: string;
    public constructor() { 
    }
    public withTemplateData(templateData: TemplateData): CreateLaunchTemplateVersionRequestBodyLaunchTemplateVersion {
        this['template_data'] = templateData;
        return this;
    }
    public set templateData(templateData: TemplateData  | undefined) {
        this['template_data'] = templateData;
    }
    public get templateData(): TemplateData | undefined {
        return this['template_data'];
    }
    public withVersionDescription(versionDescription: string): CreateLaunchTemplateVersionRequestBodyLaunchTemplateVersion {
        this['version_description'] = versionDescription;
        return this;
    }
    public set versionDescription(versionDescription: string  | undefined) {
        this['version_description'] = versionDescription;
    }
    public get versionDescription(): string | undefined {
        return this['version_description'];
    }
}