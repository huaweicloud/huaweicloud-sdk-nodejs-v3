

export class ShowTaskListByProjectIdRequest {
    private 'X-Language'?: string;
    private 'project_id'?: string;
    public offset?: number;
    public limit?: number;
    public constructor(projectId?: string) { 
        this['project_id'] = projectId;
    }
    public withXLanguage(xLanguage: string): ShowTaskListByProjectIdRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): string | undefined {
        return this['X-Language'];
    }
    public withProjectId(projectId: string): ShowTaskListByProjectIdRequest {
        this['project_id'] = projectId;
        return this;
    }
    public set projectId(projectId: string  | undefined) {
        this['project_id'] = projectId;
    }
    public get projectId(): string | undefined {
        return this['project_id'];
    }
    public withOffset(offset: number): ShowTaskListByProjectIdRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ShowTaskListByProjectIdRequest {
        this['limit'] = limit;
        return this;
    }
}