import { RouterReq } from './RouterReq';


export class DisassociaterouterRequestBody {
    public router?: RouterReq;
    public constructor(router?: RouterReq) { 
        this['router'] = router;
    }
    public withRouter(router: RouterReq): DisassociaterouterRequestBody {
        this['router'] = router;
        return this;
    }
}