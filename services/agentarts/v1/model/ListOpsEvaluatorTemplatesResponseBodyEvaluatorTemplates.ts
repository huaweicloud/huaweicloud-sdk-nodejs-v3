import { ListOpsEvaluatorTemplatesResponseBodyEvaluatorContent } from './ListOpsEvaluatorTemplatesResponseBodyEvaluatorContent';
import { ListOpsEvaluatorTemplatesResponseBodyEvaluatorInfo } from './ListOpsEvaluatorTemplatesResponseBodyEvaluatorInfo';
import { ListOpsEvaluatorTemplatesResponseBodyTags } from './ListOpsEvaluatorTemplatesResponseBodyTags';
import { OpsEvaluatorBaseInfo } from './OpsEvaluatorBaseInfo';


export class ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates {
    private 'evaluator_type'?: number;
    private 'template_id'?: string;
    public popularity?: string;
    private 'base_info'?: OpsEvaluatorBaseInfo;
    public description?: string;
    private 'evaluator_info'?: ListOpsEvaluatorTemplatesResponseBodyEvaluatorInfo;
    private 'evaluator_content'?: ListOpsEvaluatorTemplatesResponseBodyEvaluatorContent;
    public name?: string;
    public tags?: ListOpsEvaluatorTemplatesResponseBodyTags;
    public constructor(evaluatorType?: number, templateId?: string, popularity?: string, baseInfo?: OpsEvaluatorBaseInfo, description?: string, evaluatorInfo?: ListOpsEvaluatorTemplatesResponseBodyEvaluatorInfo, evaluatorContent?: ListOpsEvaluatorTemplatesResponseBodyEvaluatorContent, name?: string, tags?: ListOpsEvaluatorTemplatesResponseBodyTags) { 
        this['evaluator_type'] = evaluatorType;
        this['template_id'] = templateId;
        this['popularity'] = popularity;
        this['base_info'] = baseInfo;
        this['description'] = description;
        this['evaluator_info'] = evaluatorInfo;
        this['evaluator_content'] = evaluatorContent;
        this['name'] = name;
        this['tags'] = tags;
    }
    public withEvaluatorType(evaluatorType: number): ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates {
        this['evaluator_type'] = evaluatorType;
        return this;
    }
    public set evaluatorType(evaluatorType: number  | undefined) {
        this['evaluator_type'] = evaluatorType;
    }
    public get evaluatorType(): number | undefined {
        return this['evaluator_type'];
    }
    public withTemplateId(templateId: string): ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates {
        this['template_id'] = templateId;
        return this;
    }
    public set templateId(templateId: string  | undefined) {
        this['template_id'] = templateId;
    }
    public get templateId(): string | undefined {
        return this['template_id'];
    }
    public withPopularity(popularity: string): ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates {
        this['popularity'] = popularity;
        return this;
    }
    public withBaseInfo(baseInfo: OpsEvaluatorBaseInfo): ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates {
        this['base_info'] = baseInfo;
        return this;
    }
    public set baseInfo(baseInfo: OpsEvaluatorBaseInfo  | undefined) {
        this['base_info'] = baseInfo;
    }
    public get baseInfo(): OpsEvaluatorBaseInfo | undefined {
        return this['base_info'];
    }
    public withDescription(description: string): ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates {
        this['description'] = description;
        return this;
    }
    public withEvaluatorInfo(evaluatorInfo: ListOpsEvaluatorTemplatesResponseBodyEvaluatorInfo): ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates {
        this['evaluator_info'] = evaluatorInfo;
        return this;
    }
    public set evaluatorInfo(evaluatorInfo: ListOpsEvaluatorTemplatesResponseBodyEvaluatorInfo  | undefined) {
        this['evaluator_info'] = evaluatorInfo;
    }
    public get evaluatorInfo(): ListOpsEvaluatorTemplatesResponseBodyEvaluatorInfo | undefined {
        return this['evaluator_info'];
    }
    public withEvaluatorContent(evaluatorContent: ListOpsEvaluatorTemplatesResponseBodyEvaluatorContent): ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates {
        this['evaluator_content'] = evaluatorContent;
        return this;
    }
    public set evaluatorContent(evaluatorContent: ListOpsEvaluatorTemplatesResponseBodyEvaluatorContent  | undefined) {
        this['evaluator_content'] = evaluatorContent;
    }
    public get evaluatorContent(): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContent | undefined {
        return this['evaluator_content'];
    }
    public withName(name: string): ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates {
        this['name'] = name;
        return this;
    }
    public withTags(tags: ListOpsEvaluatorTemplatesResponseBodyTags): ListOpsEvaluatorTemplatesResponseBodyEvaluatorTemplates {
        this['tags'] = tags;
        return this;
    }
}