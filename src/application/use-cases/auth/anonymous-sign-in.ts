import * as authProto from "../../../contracts/proto/auth";
import AuthGateway from "../../ports/auth-gateway.port";
import logger from "@shared/logger";

export class AnonymousSignInUseCase {
    constructor(
        private readonly authClient: AuthGateway,
    ) {
    }


    async execute(
        deviceId: string,
    ): Promise<authProto.SessionResponse | null> {
        const request: authProto.AnonymousSignInRequest = {deviceId};
        const result = await this.authClient.anonymousSignIn(request);
        // logger.log(result);
        return result;
    }
}

export default AnonymousSignInUseCase;
