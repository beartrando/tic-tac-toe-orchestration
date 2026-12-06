import * as authProto from "../../../contracts/proto/auth";
import AuthGateway from "../../ports/auth-gateway.port";

export class RefreshTokensUseCase {
    constructor(
        private readonly authClient: AuthGateway,
    ) {
    }

    async execute(
        token: string,
    ): Promise<authProto.SessionResponse | null> {
        const request = authProto.RefreshTokensRequest.create({token});
        return this.authClient.refreshTokens(request);
    }
}

export default RefreshTokensUseCase;
