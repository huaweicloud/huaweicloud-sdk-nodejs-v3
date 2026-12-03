import { ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentInputSchemas } from './ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentInputSchemas';
import { ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentOutputSchemas } from './ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentOutputSchemas';
import { ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluator } from './ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluator';


export class ListOpsEvaluatorTemplatesResponseBodyEvaluatorContent {
    private 'input_schemas'?: Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentInputSchemas>;
    private 'output_schemas'?: Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentOutputSchemas>;
    private 'prompt_evaluator'?: ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluator;
    private 'receive_chat_history'?: boolean;
    public constructor() { 
    }
    public withInputSchemas(inputSchemas: Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentInputSchemas>): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContent {
        this['input_schemas'] = inputSchemas;
        return this;
    }
    public set inputSchemas(inputSchemas: Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentInputSchemas>  | undefined) {
        this['input_schemas'] = inputSchemas;
    }
    public get inputSchemas(): Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentInputSchemas> | undefined {
        return this['input_schemas'];
    }
    public withOutputSchemas(outputSchemas: Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentOutputSchemas>): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContent {
        this['output_schemas'] = outputSchemas;
        return this;
    }
    public set outputSchemas(outputSchemas: Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentOutputSchemas>  | undefined) {
        this['output_schemas'] = outputSchemas;
    }
    public get outputSchemas(): Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentOutputSchemas> | undefined {
        return this['output_schemas'];
    }
    public withPromptEvaluator(promptEvaluator: ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluator): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContent {
        this['prompt_evaluator'] = promptEvaluator;
        return this;
    }
    public set promptEvaluator(promptEvaluator: ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluator  | undefined) {
        this['prompt_evaluator'] = promptEvaluator;
    }
    public get promptEvaluator(): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluator | undefined {
        return this['prompt_evaluator'];
    }
    public withReceiveChatHistory(receiveChatHistory: boolean): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContent {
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