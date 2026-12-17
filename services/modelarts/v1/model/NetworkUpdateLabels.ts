

export class NetworkUpdateLabels {
    private 'os.modelarts/workspace.id'?: string;
    public constructor() { 
    }
    public withOsModelartsWorkspaceId(osModelartsWorkspaceId: string): NetworkUpdateLabels {
        this['os.modelarts/workspace.id'] = osModelartsWorkspaceId;
        return this;
    }
    public set osModelartsWorkspaceId(osModelartsWorkspaceId: string  | undefined) {
        this['os.modelarts/workspace.id'] = osModelartsWorkspaceId;
    }
    public get osModelartsWorkspaceId(): string | undefined {
        return this['os.modelarts/workspace.id'];
    }
}