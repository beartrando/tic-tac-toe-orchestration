import {createHash} from "crypto";
import AuthGateway from "../../ports/auth-gateway.port";
import ProfileGateway from "../../ports/profile-gateway.port";
import * as profileProto from "../../../contracts/proto/profile";
import * as authProto from "../../../contracts/proto/auth";
import * as errorProto from "../../../contracts/proto/common/error";
import SessionAccessToken from "../../../domain/session/value-objects/session-access-token.vo";
import {ServiceUnavailableError} from "@shared/errors";

/** Значение avatar от клиента, означающее «использовать Gravatar по email». */
export const GRAVATAR_REQUEST = "gravatar";
export const GRAVATAR_PREFIX = "gravatar:";

export type UpdateProfileInput = {
    nickname: string;
    avatar: string;
    email?: string;
};

/**
 * Обновление ника и аватарки текущего пользователя.
 * Для Gravatar: email сохраняется в auth, в профиль пишется только sha256 от email
 * (`gravatar:<hash>`), чтобы email не уходил другим игрокам.
 */
export class UpdateProfileUseCase {
    constructor(
        private readonly profile: Pick<ProfileGateway, "update">,
        private readonly auth: Pick<AuthGateway, "updateEmail">,
    ) {
    }

    async execute(
        input: UpdateProfileInput,
        accessToken: SessionAccessToken,
    ): Promise<profileProto.ProfileResponse> {
        let avatar = input.avatar.trim();

        if (avatar === GRAVATAR_REQUEST) {
            const email = (input.email ?? "").trim();

            if (!email) {
                return UpdateProfileUseCase.validationError("Email is required for Gravatar");
            }

            const userResp = await this.auth.updateEmail(authProto.UpdateEmailRequest.create({email}), accessToken);

            if (!userResp) {
                throw new ServiceUnavailableError("Auth");
            }

            if (userResp.error) {
                return {error: userResp.error};
            }

            avatar = GRAVATAR_PREFIX + UpdateProfileUseCase.gravatarHash(userResp.user?.email ?? email);
        }

        const profileResp = await this.profile.update(
            profileProto.UpdateProfileRequest.create({nickname: input.nickname, avatar}),
            accessToken,
        );

        if (!profileResp) {
            throw new ServiceUnavailableError("Profile");
        }

        return profileResp;
    }

    /** Gravatar: sha256 от обрезанного email в нижнем регистре. */
    static gravatarHash(email: string): string {
        return createHash("sha256").update(email.trim().toLowerCase()).digest("hex");
    }

    private static validationError(details: string): profileProto.ProfileResponse {
        return {
            error: errorProto.ErrorObject.create({code: errorProto.ErrorCode.VALIDATION_FAILED, details}),
        };
    }
}

export default UpdateProfileUseCase;
