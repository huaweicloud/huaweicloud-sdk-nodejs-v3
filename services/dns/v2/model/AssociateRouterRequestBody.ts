import { RouterReq } from './RouterReq';


export class AssociateRouterRequestBody {
    public router?: RouterReq;
    public constructor(router?: RouterReq) { 
        this['router'] = router;
    }
    public withRouter(router: RouterReq): AssociateRouterRequestBody {
        this['router'] = router;
        return this;
    }
}