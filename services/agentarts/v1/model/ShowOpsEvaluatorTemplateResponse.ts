import { ShowOpsEvaluatorTemplateResponseBodyTemplate } from './ShowOpsEvaluatorTemplateResponseBodyTemplate';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsEvaluatorTemplateResponse extends SdkResponse {
    public code?: number;
    public msg?: string;
    public template?: ShowOpsEvaluatorTemplateResponseBodyTemplate;
    public constructor() { 
        super();
    }
    public withCode(code: number): ShowOpsEvaluatorTemplateResponse {
        this['code'] = code;
        return this;
    }
    public withMsg(msg: string): ShowOpsEvaluatorTemplateResponse {
        this['msg'] = msg;
        return this;
    }
    public withTemplate(template: ShowOpsEvaluatorTemplateResponseBodyTemplate): ShowOpsEvaluatorTemplateResponse {
        this['template'] = template;
        return this;
    }
}