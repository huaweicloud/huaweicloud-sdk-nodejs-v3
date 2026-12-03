import { EvaluationOpsModelConfig } from './EvaluationOpsModelConfig';


export class PromptEvaluator {
    private 'message_list'?: Array<object>;
    private 'model_config'?: EvaluationOpsModelConfig;
    private 'prompt_source_type'?: number;
    private 'prompt_template_key'?: string;
    private 'prompt_template_name'?: string;
    public constructor() { 
    }
    public withMessageList(messageList: Array<object>): PromptEvaluator {
        this['message_list'] = messageList;
        return this;
    }
    public set messageList(messageList: Array<object>  | undefined) {
        this['message_list'] = messageList;
    }
    public get messageList(): Array<object> | undefined {
        return this['message_list'];
    }
    public withModelConfig(modelConfig: EvaluationOpsModelConfig): PromptEvaluator {
        this['model_config'] = modelConfig;
        return this;
    }
    public set modelConfig(modelConfig: EvaluationOpsModelConfig  | undefined) {
        this['model_config'] = modelConfig;
    }
    public get modelConfig(): EvaluationOpsModelConfig | undefined {
        return this['model_config'];
    }
    public withPromptSourceType(promptSourceType: number): PromptEvaluator {
        this['prompt_source_type'] = promptSourceType;
        return this;
    }
    public set promptSourceType(promptSourceType: number  | undefined) {
        this['prompt_source_type'] = promptSourceType;
    }
    public get promptSourceType(): number | undefined {
        return this['prompt_source_type'];
    }
    public withPromptTemplateKey(promptTemplateKey: string): PromptEvaluator {
        this['prompt_template_key'] = promptTemplateKey;
        return this;
    }
    public set promptTemplateKey(promptTemplateKey: string  | undefined) {
        this['prompt_template_key'] = promptTemplateKey;
    }
    public get promptTemplateKey(): string | undefined {
        return this['prompt_template_key'];
    }
    public withPromptTemplateName(promptTemplateName: string): PromptEvaluator {
        this['prompt_template_name'] = promptTemplateName;
        return this;
    }
    public set promptTemplateName(promptTemplateName: string  | undefined) {
        this['prompt_template_name'] = promptTemplateName;
    }
    public get promptTemplateName(): string | undefined {
        return this['prompt_template_name'];
    }
}