

export class ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorContent {
    private 'content_type'?: string;
    public format?: number;
    public text?: string;
    public constructor() { 
    }
    public withContentType(contentType: string): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorContent {
        this['content_type'] = contentType;
        return this;
    }
    public set contentType(contentType: string  | undefined) {
        this['content_type'] = contentType;
    }
    public get contentType(): string | undefined {
        return this['content_type'];
    }
    public withFormat(format: number): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorContent {
        this['format'] = format;
        return this;
    }
    public withText(text: string): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorContent {
        this['text'] = text;
        return this;
    }
}