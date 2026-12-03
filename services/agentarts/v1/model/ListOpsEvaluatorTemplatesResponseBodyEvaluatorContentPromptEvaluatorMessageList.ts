import { ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorContent } from './ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorContent';


export class ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorMessageList {
    public role?: number;
    public content?: ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorContent;
    public constructor() { 
    }
    public withRole(role: number): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorMessageList {
        this['role'] = role;
        return this;
    }
    public withContent(content: ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorContent): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorMessageList {
        this['content'] = content;
        return this;
    }
}