import * as authProto from "../../contracts/proto/auth";
import * as responseProto from "../../contracts/proto/common/response";
import SessionAccessToken from "../../domain/session/value-objects/session-access-token.vo";

/**
 * Auth-сервис. null — сервис не ответил.
 */
export interface AuthGateway {
    anonymousSignIn(request: authProto.AnonymousSignInRequest): Promise<authProto.SessionResponse | null>;

    refreshTokens(request: authProto.RefreshTokensRequest): Promise<authProto.SessionResponse | null>;

    logout(accessToken: SessionAccessToken): Promise<responseProto.SuccessResponse | null>;

    get(request: authProto.UserIdRequest, accessToken: SessionAccessToken): Promise<authProto.UserResponse | null>;

    updateEmail(request: authProto.UpdateEmailRequest, accessToken: SessionAccessToken): Promise<authProto.UserResponse | null>;
}

export default AuthGateway;
