import * as authProto from "../../contracts/proto/auth";
import * as profileProto from "../../contracts/proto/profile";
import SessionAccessToken from "../../domain/session/value-objects/session-access-token.vo";

/**
 * Profile-сервис. null — сервис не ответил.
 */
export interface ProfileGateway {
    getByUser(request: authProto.UserIdRequest, accessToken: SessionAccessToken): Promise<profileProto.ProfileResponse | null>;

    getOrCreate(accessToken: SessionAccessToken): Promise<profileProto.ProfileResponse | null>;

    get(request: profileProto.ProfileIdRequest, accessToken: SessionAccessToken): Promise<profileProto.ProfileResponse | null>;

    update(request: profileProto.UpdateProfileRequest, accessToken: SessionAccessToken): Promise<profileProto.ProfileResponse | null>;
}

export default ProfileGateway;
