

export class ListTrafficMirrorFiltersRequest {
    public id?: Array<string>;
    public name?: Array<string>;
    public description?: Array<string>;
    public limit?: number;
    public marker?: string;
    public type?: Array<string>;
    public constructor() { 
    }
    public withId(id: Array<string>): ListTrafficMirrorFiltersRequest {
        this['id'] = id;
        return this;
    }
    public withName(name: Array<string>): ListTrafficMirrorFiltersRequest {
        this['name'] = name;
        return this;
    }
    public withDescription(description: Array<string>): ListTrafficMirrorFiltersRequest {
        this['description'] = description;
        return this;
    }
    public withLimit(limit: number): ListTrafficMirrorFiltersRequest {
        this['limit'] = limit;
        return this;
    }
    public withMarker(marker: string): ListTrafficMirrorFiltersRequest {
        this['marker'] = marker;
        return this;
    }
    public withType(type: Array<string>): ListTrafficMirrorFiltersRequest {
        this['type'] = type;
        return this;
    }
}