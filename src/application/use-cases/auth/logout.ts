import * as responseProto from "../../../contracts/proto/common/response";
import AuthGateway from "../../ports/auth-gateway.port";
import SessionAccessToken from "../../../domain/session/value-objects/session-access-token.vo";

export class LogoutUseCase {
    constructor(
        private readonly authClient: AuthGateway,
    ) {
    }

    async execute(
        accessToken: SessionAccessToken,
    ): Promise<responseProto.SuccessResponse | null> {
        return this.authClient.logout(accessToken);
    }
}

export default LogoutUseCase;
