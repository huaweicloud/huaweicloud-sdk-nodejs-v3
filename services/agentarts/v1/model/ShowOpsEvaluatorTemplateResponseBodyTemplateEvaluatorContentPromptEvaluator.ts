import { ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorMessageList } from './ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorMessageList';
import { ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorModelConfig } from './ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorModelConfig';


export class ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluator {
    private 'message_list'?: Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorMessageList>;
    private 'model_config'?: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorModelConfig;
    public constructor() { 
    }
    public withMessageList(messageList: Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorMessageList>): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluator {
        this['message_list'] = messageList;
        return this;
    }
    public set messageList(messageList: Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorMessageList>  | undefined) {
        this['message_list'] = messageList;
    }
    public get messageList(): Array<ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorMessageList> | undefined {
        return this['message_list'];
    }
    public withModelConfig(modelConfig: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorModelConfig): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluator {
        this['model_config'] = modelConfig;
        return this;
    }
    public set modelConfig(modelConfig: ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorModelConfig  | undefined) {
        this['model_config'] = modelConfig;
    }
    public get modelConfig(): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentPromptEvaluatorModelConfig | undefined {
        return this['model_config'];
    }
}