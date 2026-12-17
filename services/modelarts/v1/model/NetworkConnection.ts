import { PeerConnectionItem } from './PeerConnectionItem';
import { SfsTurboConnectionItem } from './SfsTurboConnectionItem';


export class NetworkConnection {
    public peerConnectionList?: Array<PeerConnectionItem>;
    public sfsTurboConnectionList?: Array<SfsTurboConnectionItem>;
    public constructor() { 
    }
    public withPeerConnectionList(peerConnectionList: Array<PeerConnectionItem>): NetworkConnection {
        this['peerConnectionList'] = peerConnectionList;
        return this;
    }
    public withSfsTurboConnectionList(sfsTurboConnectionList: Array<SfsTurboConnectionItem>): NetworkConnection {
        this['sfsTurboConnectionList'] = sfsTurboConnectionList;
        return this;
    }
}