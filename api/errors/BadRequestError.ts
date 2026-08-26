import type * as core from "../../core/index.js";
import * as errors from "../../errors/index.js";
import type * as MailhubApi from "../index.js";

export class BadRequestError extends errors.MailhubApiError {
    constructor(body: MailhubApi.ApiError, rawResponse?: core.RawResponse) {
        super({
            message: "BadRequestError",
            statusCode: 400,
            body: body,
            rawResponse: rawResponse,
        });
        Object.setPrototypeOf(this, new.target.prototype);
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }

        this.name = "BadRequestError";
    }
}
