import { MemoryRecord } from './MemoryRecord';


export class MemorySearchRespResults {
    public record?: MemoryRecord;
    public score?: number;
    public constructor(record?: MemoryRecord, score?: number) { 
        this['record'] = record;
        this['score'] = score;
    }
    public withRecord(record: MemoryRecord): MemorySearchRespResults {
        this['record'] = record;
        return this;
    }
    public withScore(score: number): MemorySearchRespResults {
        this['score'] = score;
        return this;
    }
}