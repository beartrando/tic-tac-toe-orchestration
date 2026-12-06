import * as authProto from "../../../contracts/proto/auth";
import AuthGateway from "../../../application/ports/auth-gateway.port";
import SessionAccessToken from "../../../domain/session/value-objects/session-access-token.vo";
import {AuthClient} from "../clients/auth.client";
import AuthHelper from "../helpers/auth.helper";

/** AuthGateway поверх gRPC-клиента: токен превращается в metadata `authorization`. */
export class GrpcAuthGateway implements AuthGateway {
    constructor(private readonly client: AuthClient) {
    }

    anonymousSignIn(request: authProto.AnonymousSignInRequest) {
        return this.client.anonymousSignIn(request);
    }

    refreshTokens(request: authProto.RefreshTokensRequest) {
        return this.client.refreshTokens(request);
    }

    logout(accessToken: SessionAccessToken) {
        return this.client.logout(AuthHelper.getMetadata(accessToken));
    }

    get(request: authProto.UserIdRequest, accessToken: SessionAccessToken) {
        return this.client.get(request, AuthHelper.getMetadata(accessToken));
    }

    updateEmail(request: authProto.UpdateEmailRequest, accessToken: SessionAccessToken) {
        return this.client.updateEmail(request, AuthHelper.getMetadata(accessToken));
    }
}

export default GrpcAuthGateway;
