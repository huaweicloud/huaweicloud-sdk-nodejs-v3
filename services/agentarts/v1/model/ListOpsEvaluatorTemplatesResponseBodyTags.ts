import { ListOpsEvaluatorTemplatesResponseBodyTagsZhCN } from './ListOpsEvaluatorTemplatesResponseBodyTagsZhCN';


export class ListOpsEvaluatorTemplatesResponseBodyTags {
    private 'zh-CN'?: ListOpsEvaluatorTemplatesResponseBodyTagsZhCN;
    public constructor() { 
    }
    public withZhCN(zhCN: ListOpsEvaluatorTemplatesResponseBodyTagsZhCN): ListOpsEvaluatorTemplatesResponseBodyTags {
        this['zh-CN'] = zhCN;
        return this;
    }
    public set zhCN(zhCN: ListOpsEvaluatorTemplatesResponseBodyTagsZhCN  | undefined) {
        this['zh-CN'] = zhCN;
    }
    public get zhCN(): ListOpsEvaluatorTemplatesResponseBodyTagsZhCN | undefined {
        return this['zh-CN'];
    }
}