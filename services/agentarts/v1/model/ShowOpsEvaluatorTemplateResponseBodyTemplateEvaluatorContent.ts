import { ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentInputSchemas } from './ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentInputSchemas';
import { ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentOutputSchemas } from './ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentOutputSchemas';
import { ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluator } from './ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluator';


export class ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContent {
    private 'input_schemas'?: Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentInputSchemas>;
    private 'output_schemas'?: Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentOutputSchemas>;
    private 'prompt_evaluator'?: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluator;
    private 'receive_chat_history'?: boolean;
    public constructor(inputSchemas?: Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentInputSchemas>, outputSchemas?: Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentOutputSchemas>, promptEvaluator?: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluator) { 
        this['input_schemas'] = inputSchemas;
        this['output_schemas'] = outputSchemas;
        this['prompt_evaluator'] = promptEvaluator;
    }
    public withInputSchemas(inputSchemas: Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentInputSchemas>): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContent {
        this['input_schemas'] = inputSchemas;
        return this;
    }
    public set inputSchemas(inputSchemas: Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentInputSchemas>  | undefined) {
        this['input_schemas'] = inputSchemas;
    }
    public get inputSchemas(): Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentInputSchemas> | undefined {
        return this['input_schemas'];
    }
    public withOutputSchemas(outputSchemas: Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentOutputSchemas>): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContent {
        this['output_schemas'] = outputSchemas;
        return this;
    }
    public set outputSchemas(outputSchemas: Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentOutputSchemas>  | undefined) {
        this['output_schemas'] = outputSchemas;
    }
    public get outputSchemas(): Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentOutputSchemas> | undefined {
        return this['output_schemas'];
    }
    public withPromptEvaluator(promptEvaluator: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluator): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContent {
        this['prompt_evaluator'] = promptEvaluator;
        return this;
    }
    public set promptEvaluator(promptEvaluator: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluator  | undefined) {
        this['prompt_evaluator'] = promptEvaluator;
    }
    public get promptEvaluator(): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluator | undefined {
        return this['prompt_evaluator'];
    }
    public withReceiveChatHistory(receiveChatHistory: boolean): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContent {
        this['receive_chat_history'] = receiveChatHistory;
        return this;
    }
    public set receiveChatHistory(receiveChatHistory: boolean  | undefined) {
        this['receive_chat_history'] = receiveChatHistory;
    }
    public get receiveChatHistory(): boolean | undefined {
        return this['receive_chat_history'];
    }
}