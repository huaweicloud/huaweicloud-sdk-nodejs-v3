

export class ListOpsSynthesisItemsRequest {
    private 'synthesis_id'?: string;
    public offset?: number;
    public limit?: number;
    public constructor(synthesisId?: string) { 
        this['synthesis_id'] = synthesisId;
    }
    public withSynthesisId(synthesisId: string): ListOpsSynthesisItemsRequest {
        this['synthesis_id'] = synthesisId;
        return this;
    }
    public set synthesisId(synthesisId: string  | undefined) {
        this['synthesis_id'] = synthesisId;
    }
    public get synthesisId(): string | undefined {
        return this['synthesis_id'];
    }
    public withOffset(offset: number): ListOpsSynthesisItemsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsSynthesisItemsRequest {
        this['limit'] = limit;
        return this;
    }
}