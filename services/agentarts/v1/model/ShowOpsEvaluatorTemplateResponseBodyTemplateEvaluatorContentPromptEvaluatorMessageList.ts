import { ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorContent } from './ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorContent';


export class ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorMessageList {
    public content?: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorContent;
    public role?: number;
    public constructor() { 
    }
    public withContent(content: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorContent): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorMessageList {
        this['content'] = content;
        return this;
    }
    public withRole(role: number): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorMessageList {
        this['role'] = role;
        return this;
    }
}