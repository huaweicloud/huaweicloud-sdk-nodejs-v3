

export class SupplementDay {
    public day?: number;
    public status?: string;
    private 'zone_offset'?: string;
    public constructor() { 
    }
    public withDay(day: number): SupplementDay {
        this['day'] = day;
        return this;
    }
    public withStatus(status: string): SupplementDay {
        this['status'] = status;
        return this;
    }
    public withZoneOffset(zoneOffset: string): SupplementDay {
        this['zone_offset'] = zoneOffset;
        return this;
    }
    public set zoneOffset(zoneOffset: string  | undefined) {
        this['zone_offset'] = zoneOffset;
    }
    public get zoneOffset(): string | undefined {
        return this['zone_offset'];
    }
}