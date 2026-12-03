import { OpsEvaluatorBaseInfo } from './OpsEvaluatorBaseInfo';
import { ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContent } from './ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContent';
import { ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorInfo } from './ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorInfo';
import { ShowOpsEvaluatorTemplateResponseBodyTemplateTags } from './ShowOpsEvaluatorTemplateResponseBodyTemplateTags';


export class ShowOpsEvaluatorTemplateResponseBodyTemplate {
    private 'base_info'?: OpsEvaluatorBaseInfo;
    public description?: string;
    private 'evaluator_content'?: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContent;
    private 'evaluator_info'?: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorInfo;
    private 'evaluator_type'?: number;
    public name?: string;
    public popularity?: string;
    public tags?: ShowOpsEvaluatorTemplateResponseBodyTemplateTags;
    private 'template_id'?: string;
    public constructor(baseInfo?: OpsEvaluatorBaseInfo, description?: string, evaluatorContent?: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContent, name?: string, popularity?: string, tags?: ShowOpsEvaluatorTemplateResponseBodyTemplateTags, templateId?: string) { 
        this['base_info'] = baseInfo;
        this['description'] = description;
        this['evaluator_content'] = evaluatorContent;
        this['name'] = name;
        this['popularity'] = popularity;
        this['tags'] = tags;
        this['template_id'] = templateId;
    }
    public withBaseInfo(baseInfo: OpsEvaluatorBaseInfo): ShowOpsEvaluatorTemplateResponseBodyTemplate {
        this['base_info'] = baseInfo;
        return this;
    }
    public set baseInfo(baseInfo: OpsEvaluatorBaseInfo  | undefined) {
        this['base_info'] = baseInfo;
    }
    public get baseInfo(): OpsEvaluatorBaseInfo | undefined {
        return this['base_info'];
    }
    public withDescription(description: string): ShowOpsEvaluatorTemplateResponseBodyTemplate {
        this['description'] = description;
        return this;
    }
    public withEvaluatorContent(evaluatorContent: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContent): ShowOpsEvaluatorTemplateResponseBodyTemplate {
        this['evaluator_content'] = evaluatorContent;
        return this;
    }
    public set evaluatorContent(evaluatorContent: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContent  | undefined) {
        this['evaluator_content'] = evaluatorContent;
    }
    public get evaluatorContent(): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContent | undefined {
        return this['evaluator_content'];
    }
    public withEvaluatorInfo(evaluatorInfo: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorInfo): ShowOpsEvaluatorTemplateResponseBodyTemplate {
        this['evaluator_info'] = evaluatorInfo;
        return this;
    }
    public set evaluatorInfo(evaluatorInfo: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorInfo  | undefined) {
        this['evaluator_info'] = evaluatorInfo;
    }
    public get evaluatorInfo(): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorInfo | undefined {
        return this['evaluator_info'];
    }
    public withEvaluatorType(evaluatorType: number): ShowOpsEvaluatorTemplateResponseBodyTemplate {
        this['evaluator_type'] = evaluatorType;
        return this;
    }
    public set evaluatorType(evaluatorType: number  | undefined) {
        this['evaluator_type'] = evaluatorType;
    }
    public get evaluatorType(): number | undefined {
        return this['evaluator_type'];
    }
    public withName(name: string): ShowOpsEvaluatorTemplateResponseBodyTemplate {
        this['name'] = name;
        return this;
    }
    public withPopularity(popularity: string): ShowOpsEvaluatorTemplateResponseBodyTemplate {
        this['popularity'] = popularity;
        return this;
    }
    public withTags(tags: ShowOpsEvaluatorTemplateResponseBodyTemplateTags): ShowOpsEvaluatorTemplateResponseBodyTemplate {
        this['tags'] = tags;
        return this;
    }
    public withTemplateId(templateId: string): ShowOpsEvaluatorTemplateResponseBodyTemplate {
        this['template_id'] = templateId;
        return this;
    }
    public set templateId(templateId: string  | undefined) {
        this['template_id'] = templateId;
    }
    public get templateId(): string | undefined {
        return this['template_id'];
    }
}