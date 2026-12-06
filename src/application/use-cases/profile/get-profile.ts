import * as profileProto from "../../../contracts/proto/profile";
import ProfileGateway from "../../ports/profile-gateway.port";
import SessionAccessToken from "../../../domain/session/value-objects/session-access-token.vo";
import ProfileId from "../../../domain/profile/value-objects/profile-id.vo";

export class GetProfileUseCase {
    constructor(
        private readonly profileClient: ProfileGateway,
    ) {
    }

    async execute(
        profileId: ProfileId,
        accessToken: SessionAccessToken,
    ): Promise<profileProto.ProfileResponse | null> {
        const request = profileProto.ProfileIdRequest.create({profileId: profileId.value})
        return this.profileClient.get(
            request,
            accessToken,
        );
    }
}


export default GetProfileUseCase;
