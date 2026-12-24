import { UpdateDefectRequestBody } from './UpdateDefectRequestBody';


export class UpdateDefectStatusRequest {
    private 'X-Language'?: string;
    private 'task_id'?: string;
    public body?: UpdateDefectRequestBody;
    public constructor(taskId?: string) { 
        this['task_id'] = taskId;
    }
    public withXLanguage(xLanguage: string): UpdateDefectStatusRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): string | undefined {
        return this['X-Language'];
    }
    public withTaskId(taskId: string): UpdateDefectStatusRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withBody(body: UpdateDefectRequestBody): UpdateDefectStatusRequest {
        this['body'] = body;
        return this;
    }
}