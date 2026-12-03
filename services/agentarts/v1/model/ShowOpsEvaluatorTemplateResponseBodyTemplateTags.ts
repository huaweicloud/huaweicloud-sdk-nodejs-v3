import { ShowOpsEvaluatorTemplateResponseBodyTemplateTagsZhCN } from './ShowOpsEvaluatorTemplateResponseBodyTemplateTagsZhCN';


export class ShowOpsEvaluatorTemplateResponseBodyTemplateTags {
    private 'zh-CN'?: ShowOpsEvaluatorTemplateResponseBodyTemplateTagsZhCN;
    public constructor() { 
    }
    public withZhCN(zhCN: ShowOpsEvaluatorTemplateResponseBodyTemplateTagsZhCN): ShowOpsEvaluatorTemplateResponseBodyTemplateTags {
        this['zh-CN'] = zhCN;
        return this;
    }
    public set zhCN(zhCN: ShowOpsEvaluatorTemplateResponseBodyTemplateTagsZhCN  | undefined) {
        this['zh-CN'] = zhCN;
    }
    public get zhCN(): ShowOpsEvaluatorTemplateResponseBodyTemplateTagsZhCN | undefined {
        return this['zh-CN'];
    }
}