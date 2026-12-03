import { ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorMessageList } from './ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorMessageList';
import { ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorModelConfig } from './ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorModelConfig';


export class ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluator {
    private 'message_list'?: Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorMessageList>;
    private 'model_config'?: ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorModelConfig;
    public constructor() { 
    }
    public withMessageList(messageList: Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorMessageList>): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluator {
        this['message_list'] = messageList;
        return this;
    }
    public set messageList(messageList: Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorMessageList>  | undefined) {
        this['message_list'] = messageList;
    }
    public get messageList(): Array<ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorMessageList> | undefined {
        return this['message_list'];
    }
    public withModelConfig(modelConfig: ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorModelConfig): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluator {
        this['model_config'] = modelConfig;
        return this;
    }
    public set modelConfig(modelConfig: ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorModelConfig  | undefined) {
        this['model_config'] = modelConfig;
    }
    public get modelConfig(): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorModelConfig | undefined {
        return this['model_config'];
    }
}