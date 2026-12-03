import { PromptEvaluator } from './PromptEvaluator';


export class EvaluatorContent {
    private 'prompt_evaluator'?: PromptEvaluator;
    private 'input_schemas'?: Array<object>;
    public constructor() { 
    }
    public withPromptEvaluator(promptEvaluator: PromptEvaluator): EvaluatorContent {
        this['prompt_evaluator'] = promptEvaluator;
        return this;
    }
    public set promptEvaluator(promptEvaluator: PromptEvaluator  | undefined) {
        this['prompt_evaluator'] = promptEvaluator;
    }
    public get promptEvaluator(): PromptEvaluator | undefined {
        return this['prompt_evaluator'];
    }
    public withInputSchemas(inputSchemas: Array<object>): EvaluatorContent {
        this['input_schemas'] = inputSchemas;
        return this;
    }
    public set inputSchemas(inputSchemas: Array<object>  | undefined) {
        this['input_schemas'] = inputSchemas;
    }
    public get inputSchemas(): Array<object> | undefined {
        return this['input_schemas'];
    }
}