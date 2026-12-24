

export class ClusterCertDuration {
    public duration?: number;
    private 'expire_at'?: string;
    private 'duration_minutes'?: number;
    public constructor() { 
    }
    public withDuration(duration: number): ClusterCertDuration {
        this['duration'] = duration;
        return this;
    }
    public withExpireAt(expireAt: string): ClusterCertDuration {
        this['expire_at'] = expireAt;
        return this;
    }
    public set expireAt(expireAt: string  | undefined) {
        this['expire_at'] = expireAt;
    }
    public get expireAt(): string | undefined {
        return this['expire_at'];
    }
    public withDurationMinutes(durationMinutes: number): ClusterCertDuration {
        this['duration_minutes'] = durationMinutes;
        return this;
    }
    public set durationMinutes(durationMinutes: number  | undefined) {
        this['duration_minutes'] = durationMinutes;
    }
    public get durationMinutes(): number | undefined {
        return this['duration_minutes'];
    }
}