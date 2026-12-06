import * as authProto from "../../../contracts/proto/auth";
import AuthGateway from "../../ports/auth-gateway.port";
import SessionAccessToken from "../../../domain/session/value-objects/session-access-token.vo";
import UserId from "../../../domain/user/value-objects/user-id.vo";

export class GetUserUseCase {
    constructor(
        private readonly authClient: AuthGateway,
    ) {
    }

    async execute(
        userId: UserId,
        accessToken: SessionAccessToken,
    ): Promise<authProto.UserResponse | null> {
        const request: authProto.UserIdRequest = {userId: userId.value};
        return this.authClient.get(
            request,
            accessToken
        );
    }
}

export default GetUserUseCase;
