import * as profileProto from "../../../contracts/proto/profile";
import ProfileGateway from "../../ports/profile-gateway.port";
import SessionAccessToken from "../../../domain/session/value-objects/session-access-token.vo";

export class GetOrCreateProfileUseCase {
    constructor(
        private readonly profileClient: ProfileGateway,
    ) {
    }

    async execute(
        accessToken: SessionAccessToken,
    ): Promise<profileProto.ProfileResponse | null> {
        return this.profileClient.getOrCreate(accessToken);
    }
}


export default GetOrCreateProfileUseCase;
