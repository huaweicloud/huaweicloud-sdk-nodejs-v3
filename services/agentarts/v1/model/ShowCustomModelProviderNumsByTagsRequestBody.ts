import { CoreGatewaysMatchForTMS } from './CoreGatewaysMatchForTMS';
import { CoreGatewaysTagValuesForTMS } from './CoreGatewaysTagValuesForTMS';
import { ShowCoreGatewayNumsByTagsRequestBody } from './ShowCoreGatewayNumsByTagsRequestBody';


export class ShowCustomModelProviderNumsByTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<CoreGatewaysTagValuesForTMS>;
    public matches?: Array<CoreGatewaysMatchForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): ShowCustomModelProviderNumsByTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<CoreGatewaysTagValuesForTMS>): ShowCustomModelProviderNumsByTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<CoreGatewaysMatchForTMS>): ShowCustomModelProviderNumsByTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}