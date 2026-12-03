

export class OpsScoreCountItem {
    public score?: string;
    public count?: number;
    public constructor() { 
    }
    public withScore(score: string): OpsScoreCountItem {
        this['score'] = score;
        return this;
    }
    public withCount(count: number): OpsScoreCountItem {
        this['count'] = count;
        return this;
    }
}