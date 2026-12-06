import * as profileProto from "../../../contracts/proto/profile";
import ProfileGateway from "../../ports/profile-gateway.port";
import * as authProto from "../../../contracts/proto/auth";
import UserId from "../../../domain/user/value-objects/user-id.vo";
import SessionAccessToken from "../../../domain/session/value-objects/session-access-token.vo";

export class GetProfileByUserUseCase {
    constructor(
        private readonly profileClient: ProfileGateway,
    ) {
    }

    async execute(
        userId: UserId,
        accessToken: SessionAccessToken,
    ): Promise<profileProto.ProfileResponse | null> {
        const request = authProto.UserIdRequest.create({userId: userId.value});
        return this.profileClient.getByUser(
            request,
            accessToken
        );
    }
}


export default GetProfileByUserUseCase;
