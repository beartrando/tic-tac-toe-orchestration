import * as authProto from "../../../contracts/proto/auth";
import * as profileProto from "../../../contracts/proto/profile";
import ProfileGateway from "../../../application/ports/profile-gateway.port";
import SessionAccessToken from "../../../domain/session/value-objects/session-access-token.vo";
import {ProfileClient} from "../clients/profile.client";
import AuthHelper from "../helpers/auth.helper";

/** ProfileGateway поверх gRPC-клиента: токен превращается в metadata `authorization`. */
export class GrpcProfileGateway implements ProfileGateway {
    constructor(private readonly client: ProfileClient) {
    }

    getByUser(request: authProto.UserIdRequest, accessToken: SessionAccessToken) {
        return this.client.getByUser(request, AuthHelper.getMetadata(accessToken));
    }

    getOrCreate(accessToken: SessionAccessToken) {
        return this.client.getOrCreate(AuthHelper.getMetadata(accessToken));
    }

    get(request: profileProto.ProfileIdRequest, accessToken: SessionAccessToken) {
        return this.client.get(request, AuthHelper.getMetadata(accessToken));
    }

    update(request: profileProto.UpdateProfileRequest, accessToken: SessionAccessToken) {
        return this.client.update(request, AuthHelper.getMetadata(accessToken));
    }
}

export default GrpcProfileGateway;
