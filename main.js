"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// libs/configs/dist/lib/configs.js
var require_configs = __commonJS({
  "libs/configs/dist/lib/configs.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.config = void 0;
    var tslib_1 = require("tslib");
    var dotenv_1 = tslib_1.__importDefault(require("dotenv"));
    dotenv_1.default.config({ path: "./.env", quiet: true });
    function validateEnvVariables(env2) {
      const requiredVars = [
        "NODE_ENV",
        "GATEWAY_PORT",
        "AUTH_PORT",
        "STORE_PORT",
        "SYNC_PORT",
        "AIMETA_PORT",
        "DATABASE_ONLINE",
        "DATABASE_PASSWORD_ONLINE",
        "NODE_REDIS_URL",
        "NODE_REDIS_PORT",
        "REDIS_URL",
        "UPSTASH_REDIS_REST_URL",
        "UPSTASH_REDIS_REST_TOKEN",
        "CLOUD_NAME",
        "CLOUD_API_KEY",
        "CLOUD_API_SECRET",
        "CLOUDINARY_URL",
        "KAFKA_BROKERS",
        "KAFKA_USERNAME",
        "KAFKA_PASSWORD",
        "IPINFO_KEY",
        "COOKIE_SECRET",
        "ACTIVATION_SECRET",
        "CRYPTO_SECRET",
        "HMAC_SECRET",
        "EMAIL_CHANGE_SECRET",
        "ALGORITHM",
        "KEY_LENGTH",
        "IV_LENGTH",
        "ACCESS_TOKEN",
        "REFRESH_TOKEN",
        "PROTECT_TOKEN",
        "ACCESS_TOKEN_EXPIRE",
        "REFRESH_TOKEN_EXPIRE",
        "PROTECT_TOKEN_EXPIRE",
        "EMAIL_USERNAME",
        "EMAIL_PASSWORD",
        "EMAIL_HOST",
        "EMAIL_PORT",
        "EMAIL_FROM",
        "GOOGLE_CLIENT_ID",
        "GOOGLE_CLIENT_SECRET",
        "GITHUB_CLIENT_ID",
        "GITHUB_CLIENT_SECRET",
        "FACEBOOK_CLIENT_ID",
        "FACEBOOK_CLIENT_SECRET",
        "CONSUMER_KEY",
        "CONSUMER_SECRET",
        "DISCORD_CLIENT_ID",
        "DISCORD_CLIENT_SECRET",
        "WEB_CLIENT_URL",
        "SELLER_CLIENT_URL",
        "ADMIN_CLIENT_URL",
        "RP_NAME",
        "RP_ID",
        "AUTH_SERVER_ORIGIN",
        "GEMINI_KEY",
        "AUTH_GATEWAY",
        "STORE_GATEWAY"
      ];
      const missingVars = requiredVars.filter((key) => env2[key] === void 0 || env2[key] === "");
      if (missingVars.length > 0) {
        console.error(`Missing environment variables: ${missingVars.join(", ")}`);
        process.exit(1);
      }
    }
    var env = process.env;
    validateEnvVariables(env);
    var { NODE_ENV = "development", GATEWAY_PORT = "8001", AUTH_PORT = "8002", STORE_PORT = "8003", SYNC_PORT = "8004", AIMETA_PORT = "8005", DATABASE_ONLINE = "", DATABASE_PASSWORD_ONLINE = "", NODE_REDIS_URL = "", NODE_REDIS_PORT = "", REDIS_URL = "", UPSTASH_REDIS_REST_URL = "", UPSTASH_REDIS_REST_TOKEN = "", CLOUD_NAME = "", CLOUD_API_KEY = "", CLOUD_API_SECRET = "", CLOUDINARY_URL = "", KAFKA_BROKERS = "", KAFKA_USERNAME = "", KAFKA_PASSWORD = "", IPINFO_KEY = "", COOKIE_SECRET = "", ACTIVATION_SECRET = "", CRYPTO_SECRET = "", HMAC_SECRET = "", EMAIL_CHANGE_SECRET = "", ALGORITHM = "", KEY_LENGTH = "", IV_LENGTH = "", ACCESS_TOKEN = "", REFRESH_TOKEN = "", PROTECT_TOKEN = "", ACCESS_TOKEN_EXPIRE = "", REFRESH_TOKEN_EXPIRE = "", PROTECT_TOKEN_EXPIRE = "", EMAIL_USERNAME = "", EMAIL_PASSWORD = "", EMAIL_HOST = "", EMAIL_PORT = "", EMAIL_FROM = "", GOOGLE_CLIENT_ID = "", GOOGLE_CLIENT_SECRET = "", GITHUB_CLIENT_ID = "", GITHUB_CLIENT_SECRET = "", FACEBOOK_CLIENT_ID = "", FACEBOOK_CLIENT_SECRET = "", CONSUMER_KEY = "", CONSUMER_SECRET = "", DISCORD_CLIENT_ID = "", DISCORD_CLIENT_SECRET = "", WEB_CLIENT_URL = "", SELLER_CLIENT_URL = "", ADMIN_CLIENT_URL = "", RP_NAME = "", RP_ID = "", AUTH_SERVER_ORIGIN = "", GEMINI_KEY = "", AUTH_GATEWAY = "", STORE_GATEWAY = "" } = env;
    var ISPRODUCTION = NODE_ENV === "production";
    var DB = ISPRODUCTION ? DATABASE_ONLINE.replace("<db_password>", DATABASE_PASSWORD_ONLINE) : "mongodb://127.0.0.1/munza";
    exports2.config = {
      NODE_ENV,
      GATEWAY_PORT,
      AUTH_PORT,
      STORE_PORT,
      SYNC_PORT,
      AIMETA_PORT,
      DATABASE_ONLINE,
      DATABASE_PASSWORD_ONLINE,
      NODE_REDIS_URL,
      NODE_REDIS_PORT,
      REDIS_URL,
      UPSTASH_REDIS_REST_URL,
      UPSTASH_REDIS_REST_TOKEN,
      CLOUD_NAME,
      CLOUD_API_KEY,
      CLOUD_API_SECRET,
      CLOUDINARY_URL,
      KAFKA_BROKERS,
      KAFKA_USERNAME,
      KAFKA_PASSWORD,
      IPINFO_KEY,
      COOKIE_SECRET,
      ACTIVATION_SECRET,
      CRYPTO_SECRET,
      HMAC_SECRET,
      EMAIL_CHANGE_SECRET,
      ALGORITHM,
      KEY_LENGTH,
      IV_LENGTH,
      ACCESS_TOKEN,
      REFRESH_TOKEN,
      PROTECT_TOKEN,
      ACCESS_TOKEN_EXPIRE,
      REFRESH_TOKEN_EXPIRE,
      PROTECT_TOKEN_EXPIRE,
      EMAIL_USERNAME,
      EMAIL_PASSWORD,
      EMAIL_HOST,
      EMAIL_PORT,
      EMAIL_FROM,
      GOOGLE_CLIENT_ID,
      GOOGLE_CLIENT_SECRET,
      GITHUB_CLIENT_ID,
      GITHUB_CLIENT_SECRET,
      FACEBOOK_CLIENT_ID,
      FACEBOOK_CLIENT_SECRET,
      CONSUMER_KEY,
      CONSUMER_SECRET,
      DISCORD_CLIENT_ID,
      DISCORD_CLIENT_SECRET,
      WEB_CLIENT_URL,
      SELLER_CLIENT_URL,
      ADMIN_CLIENT_URL,
      RP_NAME,
      RP_ID,
      AUTH_SERVER_ORIGIN,
      GEMINI_KEY,
      AUTH_GATEWAY,
      STORE_GATEWAY,
      ISPRODUCTION,
      DB
    };
  }
});

// libs/configs/dist/index.js
var require_dist = __commonJS({
  "libs/configs/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_configs(), exports2);
  }
});

// libs/cloud/dist/lib/cloudinary.js
var require_cloudinary = __commonJS({
  "libs/cloud/dist/lib/cloudinary.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.cloudinary = void 0;
    var configs_1 = require_dist();
    var cloudinary_1 = require("cloudinary");
    Object.defineProperty(exports2, "cloudinary", { enumerable: true, get: function() {
      return cloudinary_1.v2;
    } });
    cloudinary_1.v2.config({
      cloud_name: configs_1.config.CLOUD_NAME,
      api_key: configs_1.config.CLOUD_API_KEY,
      api_secret: configs_1.config.CLOUD_API_SECRET
    });
  }
});

// libs/cloud/dist/lib/CloudinaryService.js
var require_CloudinaryService = __commonJS({
  "libs/cloud/dist/lib/CloudinaryService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CloudinaryService = void 0;
    var cloudinary_js_1 = require_cloudinary();
    var CloudinaryService2 = class {
      static async upload(buffer, folder, maxRetries = 3) {
        if (!buffer)
          return null;
        let attempt = 0;
        while (attempt < maxRetries) {
          try {
            return await new Promise((resolve, reject) => {
              const stream = cloudinary_js_1.cloudinary.uploader.upload_stream({ resource_type: "auto", folder }, (error, result) => {
                if (error)
                  return reject(new Error("Failed to upload file to Cloudinary"));
                if (!result)
                  return reject(new Error("Cloudinary upload returned no result"));
                resolve(result);
              });
              stream.end(buffer);
            });
          } catch (err) {
            attempt++;
            if (attempt >= maxRetries)
              throw err;
          }
        }
        return null;
      }
      static async delete(publicId, resourceType = "image") {
        if (!publicId)
          return null;
        return new Promise((resolve, reject) => {
          cloudinary_js_1.cloudinary.uploader.destroy(publicId, { resource_type: resourceType }, (error, result) => {
            if (error)
              return reject(new Error("Failed to delete file from Cloudinary"));
            resolve(result);
          });
        });
      }
    };
    exports2.CloudinaryService = CloudinaryService2;
  }
});

// libs/cloud/dist/lib/connectDatabase.js
var require_connectDatabase = __commonJS({
  "libs/cloud/dist/lib/connectDatabase.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.connectDatabase = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importDefault(require("mongoose"));
    var connectDatabase = async (databaseUrl) => {
      try {
        await mongoose_1.default.connect(databaseUrl, {
          serverSelectionTimeoutMS: 5e3
        });
        console.log("MongoDB connected successfully");
      } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
      }
    };
    exports2.connectDatabase = connectDatabase;
  }
});

// libs/cloud/dist/lib/db.js
var require_db = __commonJS({
  "libs/cloud/dist/lib/db.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.db = void 0;
    var tslib_1 = require("tslib");
    var mongoose_1 = tslib_1.__importDefault(require("mongoose"));
    var db2 = async (databaseUrl) => {
      await mongoose_1.default.connect(databaseUrl, {
        serverSelectionTimeoutMS: 5e3
      });
    };
    exports2.db = db2;
  }
});

// libs/cloud/dist/lib/kafka.js
var require_kafka = __commonJS({
  "libs/cloud/dist/lib/kafka.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.producer = exports2.kafka = void 0;
    var configs_1 = require_dist();
    var kafkajs_1 = require("kafkajs");
    exports2.kafka = new kafkajs_1.Kafka({
      clientId: "Devmun",
      brokers: [`${configs_1.config.KAFKA_BROKERS}`],
      ssl: true,
      sasl: {
        mechanism: "plain",
        username: configs_1.config.KAFKA_USERNAME,
        password: configs_1.config.KAFKA_PASSWORD
      },
      connectionTimeout: 6e4,
      requestTimeout: 6e4,
      retry: { retries: 10, initialRetryTime: 3e3 }
    });
    exports2.producer = exports2.kafka.producer({
      createPartitioner: kafkajs_1.Partitioners.LegacyPartitioner
    });
  }
});

// libs/cloud/dist/lib/redis.js
var require_redis = __commonJS({
  "libs/cloud/dist/lib/redis.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.upstashClient = exports2.nodeClient = void 0;
    var configs_1 = require_dist();
    var redis_1 = require("@upstash/redis");
    var redis_2 = require("redis");
    exports2.nodeClient = (0, redis_2.createClient)({
      url: configs_1.config.REDIS_URL
    });
    exports2.upstashClient = new redis_1.Redis({
      url: configs_1.config.UPSTASH_REDIS_REST_URL,
      token: configs_1.config.UPSTASH_REDIS_REST_TOKEN
    });
    exports2.nodeClient.on("error", function(err) {
      throw err;
    });
  }
});

// libs/cloud/dist/index.js
var require_dist2 = __commonJS({
  "libs/cloud/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_cloudinary(), exports2);
    tslib_1.__exportStar(require_CloudinaryService(), exports2);
    tslib_1.__exportStar(require_connectDatabase(), exports2);
    tslib_1.__exportStar(require_db(), exports2);
    tslib_1.__exportStar(require_kafka(), exports2);
    tslib_1.__exportStar(require_redis(), exports2);
  }
});

// libs/utils/dist/lib/catchAsync.js
var require_catchAsync = __commonJS({
  "libs/utils/dist/lib/catchAsync.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.catchAsync = catchAsync3;
    function catchAsync3(fn) {
      return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
      };
    }
  }
});

// libs/utils/dist/lib/httpStatusCode.js
var require_httpStatusCode = __commonJS({
  "libs/utils/dist/lib/httpStatusCode.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.HttpStatusCode = void 0;
    var HttpStatusCode7;
    (function(HttpStatusCode8) {
      HttpStatusCode8[HttpStatusCode8["CONTINUE"] = 100] = "CONTINUE";
      HttpStatusCode8[HttpStatusCode8["SWITCHING_PROTOCOLS"] = 101] = "SWITCHING_PROTOCOLS";
      HttpStatusCode8[HttpStatusCode8["PROCESSING"] = 102] = "PROCESSING";
      HttpStatusCode8[HttpStatusCode8["EARLY_HINTS"] = 103] = "EARLY_HINTS";
      HttpStatusCode8[HttpStatusCode8["OK"] = 200] = "OK";
      HttpStatusCode8[HttpStatusCode8["CREATED"] = 201] = "CREATED";
      HttpStatusCode8[HttpStatusCode8["ACCEPTED"] = 202] = "ACCEPTED";
      HttpStatusCode8[HttpStatusCode8["NON_AUTHORITATIVE_INFORMATION"] = 203] = "NON_AUTHORITATIVE_INFORMATION";
      HttpStatusCode8[HttpStatusCode8["NO_CONTENT"] = 204] = "NO_CONTENT";
      HttpStatusCode8[HttpStatusCode8["RESET_CONTENT"] = 205] = "RESET_CONTENT";
      HttpStatusCode8[HttpStatusCode8["PARTIAL_CONTENT"] = 206] = "PARTIAL_CONTENT";
      HttpStatusCode8[HttpStatusCode8["MULTI_STATUS"] = 207] = "MULTI_STATUS";
      HttpStatusCode8[HttpStatusCode8["ALREADY_REPORTED"] = 208] = "ALREADY_REPORTED";
      HttpStatusCode8[HttpStatusCode8["IM_USED"] = 226] = "IM_USED";
      HttpStatusCode8[HttpStatusCode8["MULTIPLE_CHOICES"] = 300] = "MULTIPLE_CHOICES";
      HttpStatusCode8[HttpStatusCode8["MOVED_PERMANENTLY"] = 301] = "MOVED_PERMANENTLY";
      HttpStatusCode8[HttpStatusCode8["FOUND"] = 302] = "FOUND";
      HttpStatusCode8[HttpStatusCode8["SEE_OTHER"] = 303] = "SEE_OTHER";
      HttpStatusCode8[HttpStatusCode8["NOT_MODIFIED"] = 304] = "NOT_MODIFIED";
      HttpStatusCode8[HttpStatusCode8["USE_PROXY"] = 305] = "USE_PROXY";
      HttpStatusCode8[HttpStatusCode8["TEMPORARY_REDIRECT"] = 307] = "TEMPORARY_REDIRECT";
      HttpStatusCode8[HttpStatusCode8["PERMANENT_REDIRECT"] = 308] = "PERMANENT_REDIRECT";
      HttpStatusCode8[HttpStatusCode8["BAD_REQUEST"] = 400] = "BAD_REQUEST";
      HttpStatusCode8[HttpStatusCode8["UNAUTHORIZED"] = 401] = "UNAUTHORIZED";
      HttpStatusCode8[HttpStatusCode8["PAYMENT_REQUIRED"] = 402] = "PAYMENT_REQUIRED";
      HttpStatusCode8[HttpStatusCode8["FORBIDDEN"] = 403] = "FORBIDDEN";
      HttpStatusCode8[HttpStatusCode8["NOT_FOUND"] = 404] = "NOT_FOUND";
      HttpStatusCode8[HttpStatusCode8["METHOD_NOT_ALLOWED"] = 405] = "METHOD_NOT_ALLOWED";
      HttpStatusCode8[HttpStatusCode8["NOT_ACCEPTABLE"] = 406] = "NOT_ACCEPTABLE";
      HttpStatusCode8[HttpStatusCode8["PROXY_AUTHENTICATION_REQUIRED"] = 407] = "PROXY_AUTHENTICATION_REQUIRED";
      HttpStatusCode8[HttpStatusCode8["REQUEST_TIMEOUT"] = 408] = "REQUEST_TIMEOUT";
      HttpStatusCode8[HttpStatusCode8["CONFLICT"] = 409] = "CONFLICT";
      HttpStatusCode8[HttpStatusCode8["GONE"] = 410] = "GONE";
      HttpStatusCode8[HttpStatusCode8["LENGTH_REQUIRED"] = 411] = "LENGTH_REQUIRED";
      HttpStatusCode8[HttpStatusCode8["PRECONDITION_FAILED"] = 412] = "PRECONDITION_FAILED";
      HttpStatusCode8[HttpStatusCode8["PAYLOAD_TOO_LARGE"] = 413] = "PAYLOAD_TOO_LARGE";
      HttpStatusCode8[HttpStatusCode8["URI_TOO_LONG"] = 414] = "URI_TOO_LONG";
      HttpStatusCode8[HttpStatusCode8["UNSUPPORTED_MEDIA_TYPE"] = 415] = "UNSUPPORTED_MEDIA_TYPE";
      HttpStatusCode8[HttpStatusCode8["RANGE_NOT_SATISFIABLE"] = 416] = "RANGE_NOT_SATISFIABLE";
      HttpStatusCode8[HttpStatusCode8["EXPECTATION_FAILED"] = 417] = "EXPECTATION_FAILED";
      HttpStatusCode8[HttpStatusCode8["IM_A_TEAPOT"] = 418] = "IM_A_TEAPOT";
      HttpStatusCode8[HttpStatusCode8["MISDIRECTED_REQUEST"] = 421] = "MISDIRECTED_REQUEST";
      HttpStatusCode8[HttpStatusCode8["UNPROCESSABLE_ENTITY"] = 422] = "UNPROCESSABLE_ENTITY";
      HttpStatusCode8[HttpStatusCode8["LOCKED"] = 423] = "LOCKED";
      HttpStatusCode8[HttpStatusCode8["FAILED_DEPENDENCY"] = 424] = "FAILED_DEPENDENCY";
      HttpStatusCode8[HttpStatusCode8["TOO_EARLY"] = 425] = "TOO_EARLY";
      HttpStatusCode8[HttpStatusCode8["UPGRADE_REQUIRED"] = 426] = "UPGRADE_REQUIRED";
      HttpStatusCode8[HttpStatusCode8["PRECONDITION_REQUIRED"] = 428] = "PRECONDITION_REQUIRED";
      HttpStatusCode8[HttpStatusCode8["TOO_MANY_REQUESTS"] = 429] = "TOO_MANY_REQUESTS";
      HttpStatusCode8[HttpStatusCode8["REQUEST_HEADER_FIELDS_TOO_LARGE"] = 431] = "REQUEST_HEADER_FIELDS_TOO_LARGE";
      HttpStatusCode8[HttpStatusCode8["UNAVAILABLE_FOR_LEGAL_REASONS"] = 451] = "UNAVAILABLE_FOR_LEGAL_REASONS";
      HttpStatusCode8[HttpStatusCode8["INTERNAL_SERVER_ERROR"] = 500] = "INTERNAL_SERVER_ERROR";
      HttpStatusCode8[HttpStatusCode8["NOT_IMPLEMENTED"] = 501] = "NOT_IMPLEMENTED";
      HttpStatusCode8[HttpStatusCode8["BAD_GATEWAY"] = 502] = "BAD_GATEWAY";
      HttpStatusCode8[HttpStatusCode8["SERVICE_UNAVAILABLE"] = 503] = "SERVICE_UNAVAILABLE";
      HttpStatusCode8[HttpStatusCode8["GATEWAY_TIMEOUT"] = 504] = "GATEWAY_TIMEOUT";
      HttpStatusCode8[HttpStatusCode8["HTTP_VERSION_NOT_SUPPORTED"] = 505] = "HTTP_VERSION_NOT_SUPPORTED";
      HttpStatusCode8[HttpStatusCode8["VARIANT_ALSO_NEGOTIATES"] = 506] = "VARIANT_ALSO_NEGOTIATES";
      HttpStatusCode8[HttpStatusCode8["INSUFFICIENT_STORAGE"] = 507] = "INSUFFICIENT_STORAGE";
      HttpStatusCode8[HttpStatusCode8["LOOP_DETECTED"] = 508] = "LOOP_DETECTED";
      HttpStatusCode8[HttpStatusCode8["NOT_EXTENDED"] = 510] = "NOT_EXTENDED";
      HttpStatusCode8[HttpStatusCode8["NETWORK_AUTHENTICATION_REQUIRED"] = 511] = "NETWORK_AUTHENTICATION_REQUIRED";
    })(HttpStatusCode7 || (exports2.HttpStatusCode = HttpStatusCode7 = {}));
    exports2.default = HttpStatusCode7;
  }
});

// libs/utils/dist/lib/status.js
var require_status = __commonJS({
  "libs/utils/dist/lib/status.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Status = void 0;
    var Status2;
    (function(Status3) {
      Status3["SUCCESS"] = "success";
      Status3["CREATED"] = "created";
      Status3["ACCEPTED"] = "accepted";
      Status3["FAIL"] = "fail";
      Status3["ERROR"] = "error";
      Status3["INVALID"] = "invalid";
      Status3["UNAUTHORIZED"] = "unauthorized";
      Status3["FORBIDDEN"] = "forbidden";
      Status3["NOT_FOUND"] = "not_found";
      Status3["CONFLICT"] = "conflict";
      Status3["TOO_MANY_REQUESTS"] = "too_many_requests";
      Status3["PENDING"] = "pending";
      Status3["PROCESSING"] = "processing";
      Status3["QUEUED"] = "queued";
      Status3["INFO"] = "info";
      Status3["REDIRECT"] = "redirect";
      Status3["NOT_MODIFIED"] = "not_modified";
      Status3["WARNING"] = "warning";
      Status3["DEPRECATED"] = "deprecated";
      Status3["UNSUPPORTED"] = "unsupported";
      Status3["MAINTENANCE"] = "maintenance";
      Status3["EXPIRING"] = "expiring";
      Status3["CANCELLED"] = "cancelled";
      Status3["RETRY"] = "retry";
      Status3["BLOCKED"] = "blocked";
      Status3["TIMEOUT"] = "timeout";
      Status3["UPDATED"] = "updated";
      Status3["DELETED"] = "deleted";
      Status3["RESET"] = "reset";
      Status3["SYSTEM_FAILURE"] = "system_failure";
      Status3["UNDER_LOAD"] = "under_load";
    })(Status2 || (exports2.Status = Status2 = {}));
  }
});

// libs/utils/dist/index.js
var require_dist3 = __commonJS({
  "libs/utils/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_catchAsync(), exports2);
    tslib_1.__exportStar(require_httpStatusCode(), exports2);
    tslib_1.__exportStar(require_status(), exports2);
  }
});

// libs/middlewares/dist/lib/errors/ApiError.js
var require_ApiError = __commonJS({
  "libs/middlewares/dist/lib/errors/ApiError.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ApiError = void 0;
    var utils_1 = require_dist3();
    var ApiError7 = class extends Error {
      statusCode;
      status;
      isOperational;
      constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = statusCode.toString().startsWith("4") ? utils_1.Status.FAIL : utils_1.Status.ERROR;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
      }
    };
    exports2.ApiError = ApiError7;
  }
});

// libs/middlewares/dist/lib/errors/globalError.js
var require_globalError = __commonJS({
  "libs/middlewares/dist/lib/errors/globalError.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.globalErrorHandler = void 0;
    var configs_1 = require_dist();
    var utils_1 = require_dist3();
    var ApiError_js_1 = require_ApiError();
    var handleInvalidFieldError = (err) => {
      const message = `Invalid input provided for the ${err.path} field: "${err.value}". Please provide a valid value and try again.`;
      return new ApiError_js_1.ApiError(message, utils_1.HttpStatusCode.BAD_REQUEST);
    };
    var handleDuplicateValueError = (err) => {
      const value = err.errmsg?.match(/(["'])(\\?.)*?\1/);
      const duplicateValue = value ? value[0] : "";
      const message = `The value ${duplicateValue} already exists. Duplicate entries are not allowed. Please choose a different value and try again.`;
      return new ApiError_js_1.ApiError(message, utils_1.HttpStatusCode.CONFLICT);
    };
    var handleInputValidationError = (err) => {
      const errors = Object.values(err.errors ?? {}).map((el) => el.message);
      const message = `There were validation errors in your input. ${errors.join(". ")}. Please correct them and try again.`;
      return new ApiError_js_1.ApiError(message, utils_1.HttpStatusCode.UNPROCESSABLE_ENTITY);
    };
    var handleDocumentNotFoundError = () => {
      return new ApiError_js_1.ApiError("The requested resource could not be found. Please check your input and try again.", utils_1.HttpStatusCode.NOT_FOUND);
    };
    var handleStrictModeError = (err) => {
      const message = `Field "${err.path}" is not allowed under strict schema rules. Please check your data and try again.`;
      return new ApiError_js_1.ApiError(message, utils_1.HttpStatusCode.BAD_REQUEST);
    };
    var handleMissingSchemaError = (err) => {
      const message = `The schema for "${err.message}" is missing. Please ensure all schemas are registered correctly.`;
      return new ApiError_js_1.ApiError(message, utils_1.HttpStatusCode.INTERNAL_SERVER_ERROR);
    };
    var handleDisconnectedError = () => {
      return new ApiError_js_1.ApiError("Lost connection to the database. Please try again later.", utils_1.HttpStatusCode.SERVICE_UNAVAILABLE);
    };
    var handleInvalidTokenError = () => {
      return new ApiError_js_1.ApiError("Your session is invalid or has been tampered with. Please try again later.", utils_1.HttpStatusCode.UNAUTHORIZED);
    };
    var handleExpiredTokenError = () => {
      return new ApiError_js_1.ApiError("Your session has expired. Please try again later.", utils_1.HttpStatusCode.UNAUTHORIZED);
    };
    var handleInactiveTokenError = () => {
      return new ApiError_js_1.ApiError("This token is not yet active. Please check the token activation time and try again.", utils_1.HttpStatusCode.UNAUTHORIZED);
    };
    var sendError = (err, res, isDev) => {
      const statusCode = err.statusCode ?? utils_1.HttpStatusCode.INTERNAL_SERVER_ERROR;
      const status = err.status ?? "error";
      if (isDev) {
        res.status(statusCode).json({
          status,
          error: err,
          message: err.message,
          stack: err.stack
        });
      } else {
        if (err.isOperational) {
          res.status(statusCode).json({
            status,
            message: err.message
          });
        } else {
          res.status(utils_1.HttpStatusCode.INTERNAL_SERVER_ERROR).json({
            status: "error",
            message: "Something went very wrong! Our team has been notified, and we are working to fix this issue."
          });
        }
      }
    };
    var globalErrorHandler2 = (err, _req, res, next) => {
      err.statusCode = err.statusCode ?? utils_1.HttpStatusCode.INTERNAL_SERVER_ERROR;
      err.status = err.status ?? "error";
      const isDev = configs_1.config.NODE_ENV === "development";
      if (err.name === "CastError") {
        err = handleInvalidFieldError(err);
      } else if (err.name === "ValidationError") {
        err = handleInputValidationError(err);
      } else if (err.name === "DocumentNotFoundError") {
        err = handleDocumentNotFoundError();
      } else if (err.name === "StrictModeError") {
        err = handleStrictModeError(err);
      } else if (err.name === "MissingSchemaError") {
        err = handleMissingSchemaError(err);
      } else if (err.name === "DisconnectedError") {
        err = handleDisconnectedError();
      } else if (err.name === "JsonWebTokenError") {
        err = handleInvalidTokenError();
      } else if (err.name === "TokenExpiredError") {
        err = handleExpiredTokenError();
      } else if (err.name === "NotBeforeError") {
        err = handleInactiveTokenError();
      } else if (err.code === 11e3) {
        err = handleDuplicateValueError(err);
      }
      sendError(err, res, isDev);
      next();
    };
    exports2.globalErrorHandler = globalErrorHandler2;
  }
});

// libs/middlewares/dist/lib/rateLimit/rateLimiter.js
var require_rateLimiter = __commonJS({
  "libs/middlewares/dist/lib/rateLimit/rateLimiter.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.rateLimiter = void 0;
    var tslib_1 = require("tslib");
    var utils_1 = require_dist3();
    var express_rate_limit_1 = tslib_1.__importDefault(require("express-rate-limit"));
    var ApiError_js_1 = require_ApiError();
    var rateLimiter = ({ windowMs = 15 * 60 * 1e3, max = 1e4, message = "Too many requests, please try again later." } = {}) => {
      return (0, express_rate_limit_1.default)({
        windowMs,
        max,
        standardHeaders: "draft-7",
        legacyHeaders: false,
        handler: (_req, _res, next) => {
          next(new ApiError_js_1.ApiError(message, utils_1.HttpStatusCode.TOO_MANY_REQUESTS));
        }
      });
    };
    exports2.rateLimiter = rateLimiter;
  }
});

// libs/middlewares/dist/index.js
var require_dist4 = __commonJS({
  "libs/middlewares/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_ApiError(), exports2);
    tslib_1.__exportStar(require_globalError(), exports2);
    tslib_1.__exportStar(require_rateLimiter(), exports2);
  }
});

// libs/protect/dist/lib/engine/constants.js
var require_constants = __commonJS({
  "libs/protect/dist/lib/engine/constants.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.COOKIE_BUYER_PENDING_2FA = exports2.COOKIE_BUYER_PROTECT = exports2.COOKIE_BUYER_REFRESH = exports2.COOKIE_BUYER_ACCESS = exports2.COOKIE_SELLER_PENDING_2FA = exports2.COOKIE_SELLER_PROTECT = exports2.COOKIE_SELLER_REFRESH = exports2.COOKIE_SELLER_ACCESS = exports2.COOKIE_MARKETING_PENDING_2FA = exports2.COOKIE_MARKETING_PROTECT = exports2.COOKIE_MARKETING_REFRESH = exports2.COOKIE_MARKETING_ACCESS = exports2.COOKIE_FINANCE_PENDING_2FA = exports2.COOKIE_FINANCE_PROTECT = exports2.COOKIE_FINANCE_REFRESH = exports2.COOKIE_FINANCE_ACCESS = exports2.COOKIE_OPERATIONS_PENDING_2FA = exports2.COOKIE_OPERATIONS_PROTECT = exports2.COOKIE_OPERATIONS_REFRESH = exports2.COOKIE_OPERATIONS_ACCESS = exports2.COOKIE_SUPPORT_PENDING_2FA = exports2.COOKIE_SUPPORT_PROTECT = exports2.COOKIE_SUPPORT_REFRESH = exports2.COOKIE_SUPPORT_ACCESS = exports2.COOKIE_ADMIN_PENDING_2FA = exports2.COOKIE_ADMIN_PROTECT = exports2.COOKIE_ADMIN_REFRESH = exports2.COOKIE_ADMIN_ACCESS = exports2.COOKIE_SUPERADMIN_PENDING_2FA = exports2.COOKIE_SUPERADMIN_PROTECT = exports2.COOKIE_SUPERADMIN_REFRESH = exports2.COOKIE_SUPERADMIN_ACCESS = exports2.COOKIE_OPTIONS_NOT_HTTP = exports2.COOKIE_OPTIONS_HTTP = exports2.ENABLE_SIGNATURE = exports2.ENABLE2FA_COOKIE_EXP = exports2.PROTECT_COOKIE_EXP = exports2.REFRESH_COOKIE_EXP = exports2.ACCESS_COOKIE_EXP = exports2.PROTECT_TTL = exports2.REFRESH_TTL = exports2.ACCESS_TTL = void 0;
    var configs_1 = require_dist();
    exports2.ACCESS_TTL = parseInt(configs_1.config.ACCESS_TOKEN_EXPIRE ?? "30", 10);
    exports2.REFRESH_TTL = parseInt(configs_1.config.REFRESH_TOKEN_EXPIRE ?? "3", 10);
    exports2.PROTECT_TTL = parseInt(configs_1.config.PROTECT_TOKEN_EXPIRE ?? "3", 10);
    exports2.ACCESS_COOKIE_EXP = {
      expires: new Date(Date.now() + exports2.ACCESS_TTL * 60 * 1e3),
      maxAge: exports2.ACCESS_TTL * 60 * 1e3
    };
    exports2.REFRESH_COOKIE_EXP = {
      expires: new Date(Date.now() + exports2.REFRESH_TTL * 24 * 60 * 60 * 1e3),
      maxAge: exports2.REFRESH_TTL * 24 * 60 * 60 * 1e3
    };
    exports2.PROTECT_COOKIE_EXP = {
      expires: new Date(Date.now() + exports2.PROTECT_TTL * 24 * 60 * 60 * 1e3),
      maxAge: exports2.PROTECT_TTL * 24 * 60 * 60 * 1e3
    };
    exports2.ENABLE2FA_COOKIE_EXP = {
      expires: new Date(Date.now() + 5 * 60 * 1e3),
      maxAge: 5 * 60 * 1e3
    };
    exports2.ENABLE_SIGNATURE = {
      signed: true
    };
    exports2.COOKIE_OPTIONS_HTTP = {
      httpOnly: true,
      sameSite: "none",
      secure: true,
      path: "/",
      domain: configs_1.config.ISPRODUCTION ? ".devmun.xyz" : "localhost"
    };
    exports2.COOKIE_OPTIONS_NOT_HTTP = {
      httpOnly: true,
      sameSite: "none",
      secure: true,
      path: "/",
      domain: configs_1.config.ISPRODUCTION ? ".devmun.xyz" : "localhost"
    };
    exports2.COOKIE_SUPERADMIN_ACCESS = "xsa1fe7";
    exports2.COOKIE_SUPERADMIN_REFRESH = "xsa2be3";
    exports2.COOKIE_SUPERADMIN_PROTECT = "xsa3cd4";
    exports2.COOKIE_SUPERADMIN_PENDING_2FA = "xsa3cd5";
    exports2.COOKIE_ADMIN_ACCESS = "xad1fe7";
    exports2.COOKIE_ADMIN_REFRESH = "xad2be3";
    exports2.COOKIE_ADMIN_PROTECT = "xad3cd4";
    exports2.COOKIE_ADMIN_PENDING_2FA = "xad3cd5";
    exports2.COOKIE_SUPPORT_ACCESS = "xsu1fe7";
    exports2.COOKIE_SUPPORT_REFRESH = "xsu2be3";
    exports2.COOKIE_SUPPORT_PROTECT = "xsu3cd4";
    exports2.COOKIE_SUPPORT_PENDING_2FA = "xsu3cd5";
    exports2.COOKIE_OPERATIONS_ACCESS = "xop1fe7";
    exports2.COOKIE_OPERATIONS_REFRESH = "xop2be3";
    exports2.COOKIE_OPERATIONS_PROTECT = "xop3cd4";
    exports2.COOKIE_OPERATIONS_PENDING_2FA = "xop3cd5";
    exports2.COOKIE_FINANCE_ACCESS = "xfi1fe7";
    exports2.COOKIE_FINANCE_REFRESH = "xfi2be3";
    exports2.COOKIE_FINANCE_PROTECT = "xfi3cd4";
    exports2.COOKIE_FINANCE_PENDING_2FA = "xfi3cd5";
    exports2.COOKIE_MARKETING_ACCESS = "xma1fe7";
    exports2.COOKIE_MARKETING_REFRESH = "xma2be3";
    exports2.COOKIE_MARKETING_PROTECT = "xma3cd4";
    exports2.COOKIE_MARKETING_PENDING_2FA = "xma3cd5";
    exports2.COOKIE_SELLER_ACCESS = "xa91fe7";
    exports2.COOKIE_SELLER_REFRESH = "xa92be3";
    exports2.COOKIE_SELLER_PROTECT = "xa93cd4";
    exports2.COOKIE_SELLER_PENDING_2FA = "xa93cd5";
    exports2.COOKIE_BUYER_ACCESS = "xd91fe7";
    exports2.COOKIE_BUYER_REFRESH = "xd92be3";
    exports2.COOKIE_BUYER_PROTECT = "xd93cd4";
    exports2.COOKIE_BUYER_PENDING_2FA = "xd93cd5";
  }
});

// libs/protect/dist/lib/engine/CookieService.js
var require_CookieService = __commonJS({
  "libs/protect/dist/lib/engine/CookieService.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.CookieService = void 0;
    var middlewares_1 = require_dist4();
    var utils_1 = require_dist3();
    var constants_js_1 = require_constants();
    var CookieService2 = class {
      role;
      model;
      constructor(options) {
        this.role = options.role;
        this.model = options.model;
      }
      getCookieNames() {
        return {
          access: this.role === "buyer" ? constants_js_1.COOKIE_BUYER_ACCESS : this.role === "seller" ? constants_js_1.COOKIE_SELLER_ACCESS : this.role === "superadmin" ? constants_js_1.COOKIE_SUPERADMIN_ACCESS : this.role === "admin" ? constants_js_1.COOKIE_ADMIN_ACCESS : this.role === "support" ? constants_js_1.COOKIE_SUPPORT_ACCESS : this.role === "operations" ? constants_js_1.COOKIE_OPERATIONS_ACCESS : this.role === "finance" ? constants_js_1.COOKIE_FINANCE_ACCESS : this.role === "marketing" ? constants_js_1.COOKIE_MARKETING_ACCESS : "A1",
          refresh: this.role === "buyer" ? constants_js_1.COOKIE_BUYER_REFRESH : this.role === "seller" ? constants_js_1.COOKIE_SELLER_REFRESH : this.role === "superadmin" ? constants_js_1.COOKIE_SUPERADMIN_REFRESH : this.role === "admin" ? constants_js_1.COOKIE_ADMIN_REFRESH : this.role === "support" ? constants_js_1.COOKIE_SUPPORT_REFRESH : this.role === "operations" ? constants_js_1.COOKIE_OPERATIONS_REFRESH : this.role === "finance" ? constants_js_1.COOKIE_FINANCE_REFRESH : this.role === "marketing" ? constants_js_1.COOKIE_MARKETING_REFRESH : "A2",
          protect: this.role === "buyer" ? constants_js_1.COOKIE_BUYER_PROTECT : this.role === "seller" ? constants_js_1.COOKIE_SELLER_PROTECT : this.role === "superadmin" ? constants_js_1.COOKIE_SUPERADMIN_PROTECT : this.role === "admin" ? constants_js_1.COOKIE_ADMIN_PROTECT : this.role === "support" ? constants_js_1.COOKIE_SUPPORT_PROTECT : this.role === "operations" ? constants_js_1.COOKIE_OPERATIONS_PROTECT : this.role === "finance" ? constants_js_1.COOKIE_FINANCE_PROTECT : this.role === "marketing" ? constants_js_1.COOKIE_MARKETING_PROTECT : "A3",
          pending2FA: this.role === "buyer" ? constants_js_1.COOKIE_BUYER_PENDING_2FA : this.role === "seller" ? constants_js_1.COOKIE_SELLER_PENDING_2FA : this.role === "superadmin" ? constants_js_1.COOKIE_SUPERADMIN_PENDING_2FA : this.role === "admin" ? constants_js_1.COOKIE_ADMIN_PENDING_2FA : this.role === "support" ? constants_js_1.COOKIE_SUPPORT_PENDING_2FA : this.role === "operations" ? constants_js_1.COOKIE_OPERATIONS_PENDING_2FA : this.role === "finance" ? constants_js_1.COOKIE_FINANCE_PENDING_2FA : this.role === "marketing" ? constants_js_1.COOKIE_MARKETING_PENDING_2FA : "A4"
        };
      }
      getCookieConfig(type) {
        return {
          name: this.getCookieNames()[type],
          expires: type === "access" ? constants_js_1.ACCESS_COOKIE_EXP : type === "refresh" ? constants_js_1.REFRESH_COOKIE_EXP : type === "pending2FA" ? (
            // ? {ENABLE2FA_COOKIE_EXP}
            {}
          ) : constants_js_1.PROTECT_COOKIE_EXP,
          options: type === "protect" ? constants_js_1.COOKIE_OPTIONS_NOT_HTTP : constants_js_1.COOKIE_OPTIONS_HTTP,
          signed: type === "access" ? true : false
        };
      }
      createCookie = (type, payload = "", remember = false) => {
        try {
          const base = this.getCookieConfig(type);
          const options = remember ? {
            ...base.options,
            ...base.expires,
            signed: type === "access" ? true : false
          } : { ...base.options, signed: type === "access" ? true : false };
          return [base.name, payload, options];
        } catch {
          throw new middlewares_1.ApiError("Failed to create access cookie.", utils_1.HttpStatusCode.INTERNAL_SERVER_ERROR);
        }
      };
      clearCookie = (res, type) => {
        const config11 = this.getCookieConfig(type);
        res.clearCookie(config11.name, config11.options);
      };
      clearAllCookies = (res) => {
        ["access", "refresh", "protect", "enable2FA"].forEach((type) => this.clearCookie(res, type));
      };
      sessionUnauthorized = (res, next) => {
        this.clearAllCookies(res);
        return next(new middlewares_1.ApiError("Your session has expired or is no longer available. Please log in again to continue.", utils_1.HttpStatusCode.UNAUTHORIZED));
      };
      get cookieToolkit() {
        return {
          getCookieNames: this.getCookieNames.bind(this),
          getCookieConfig: this.getCookieConfig.bind(this),
          createCookie: this.createCookie.bind(this),
          clearCookie: this.clearCookie.bind(this),
          clearAllCookies: this.clearAllCookies.bind(this),
          sessionUnauthorized: this.sessionUnauthorized.bind(this)
        };
      }
    };
    exports2.CookieService = CookieService2;
  }
});

// libs/security/dist/lib/security.js
var require_security = __commonJS({
  "libs/security/dist/lib/security.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Crypto = void 0;
    var tslib_1 = require("tslib");
    var configs_1 = require_dist();
    var crypto_1 = tslib_1.__importStar(require("crypto"));
    var Crypto5 = class {
      static cipheriv = async (text, password) => {
        try {
          const salt = (0, crypto_1.randomFillSync)(new Uint8Array(16));
          const iv = (0, crypto_1.randomFillSync)(new Uint8Array(Number(configs_1.config.IV_LENGTH)));
          const key = (0, crypto_1.scryptSync)(password, salt, Number(configs_1.config.KEY_LENGTH));
          const cipher = (0, crypto_1.createCipheriv)(String(configs_1.config.ALGORITHM), key, iv);
          let encrypted = cipher.update(JSON.stringify(text), "utf8", "hex");
          encrypted += cipher.final("hex");
          return {
            salt: Buffer.from(salt).toString("hex"),
            iv: Buffer.from(iv).toString("hex"),
            data: encrypted
          };
        } catch (error) {
          throw new Error(`Encryption failed using scrypt: ${error.message}`);
        }
      };
      static decipheriv = async (data, password) => {
        try {
          const salt = new Uint8Array(Buffer.from(data.salt, "hex"));
          const iv = new Uint8Array(Buffer.from(data.iv, "hex"));
          const key = (0, crypto_1.scryptSync)(password, salt, Number(configs_1.config.KEY_LENGTH));
          const decipher = (0, crypto_1.createDecipheriv)(String(configs_1.config.ALGORITHM), key, iv);
          let decrypted = decipher.update(data.data, "hex", "utf8");
          decrypted += decipher.final("utf8");
          return JSON.parse(decrypted);
        } catch (error) {
          throw new Error(`Encryption failed using scrypt: ${error.message}`);
        }
      };
      static hmac = (payload, key = configs_1.config.HMAC_SECRET) => {
        return (0, crypto_1.createHmac)("sha256", key).update(payload).digest("hex");
      };
      static hash = (payload) => {
        return crypto_1.default.createHash("sha256").update(payload).digest("hex");
      };
      static randomHexString(length = 32) {
        return (0, crypto_1.randomBytes)(length).toString("hex");
      }
      static generateRSAKeyPair() {
        return (0, crypto_1.generateKeyPairSync)("rsa", {
          modulusLength: 2048,
          publicKeyEncoding: { type: "spki", format: "pem" },
          privateKeyEncoding: { type: "pkcs8", format: "pem" }
        });
      }
      static encryptWithPublicKey(plaintext, publicKey) {
        return (0, crypto_1.publicEncrypt)(publicKey, Buffer.from(plaintext, "utf8")).toString("base64");
      }
      static decryptWithPrivateKey(ciphertext, privateKey) {
        return (0, crypto_1.privateDecrypt)(privateKey, Buffer.from(ciphertext, "base64")).toString("utf8");
      }
      static safeCompare(a, b) {
        const bufA = Buffer.from(a);
        const bufB = Buffer.from(b);
        if (bufA.length !== bufB.length)
          return false;
        return crypto_1.default.timingSafeEqual(bufA, bufB);
      }
    };
    exports2.Crypto = Crypto5;
  }
});

// libs/security/dist/index.js
var require_dist5 = __commonJS({
  "libs/security/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_security(), exports2);
  }
});

// libs/protect/dist/lib/protect.js
var require_protect = __commonJS({
  "libs/protect/dist/lib/protect.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Protect = void 0;
    var tslib_1 = require("tslib");
    var cloud_1 = require_dist2();
    var configs_1 = require_dist();
    var middlewares_1 = require_dist4();
    var security_1 = require_dist5();
    var utils_1 = require_dist3();
    var jsonwebtoken_1 = tslib_1.__importDefault(require("jsonwebtoken"));
    var CookieService_js_1 = require_CookieService();
    var Protect3 = class extends CookieService_js_1.CookieService {
      constructor(options) {
        super(options);
      }
      validateToken = (0, utils_1.catchAsync)(async (req, res, next) => {
        const accessCookie = req.signedCookies[this.getCookieNames().access];
        if (accessCookie === false) {
          return next(new middlewares_1.ApiError("Your session has expired or is no longer available. Please log in again to continue.", utils_1.HttpStatusCode.UNAUTHORIZED));
        }
        const decoded = jsonwebtoken_1.default.verify(accessCookie, configs_1.config.ACCESS_TOKEN);
        req.userId = decoded?.id;
        req.accessToken = accessCookie;
        next();
      });
      requireAuth = (0, utils_1.catchAsync)(async (req, res, next) => {
        const { userId, accessToken } = req;
        const p = cloud_1.nodeClient.multi();
        p.SISMEMBER(`${this.role}/${userId}:session`, security_1.Crypto.hmac(String(accessToken)));
        p.json.GET(`${this.role}/${userId}`);
        const [sessionToken, user] = await p.exec();
        if (!sessionToken || !user) {
          return this.sessionUnauthorized(res, next);
        }
        req.self = user;
        next();
      });
      restrictTo = (...roles) => {
        return (req, res, next) => {
          const user = req?.self;
          if (!user?.role || !roles.includes(user.role)) {
            return next(new middlewares_1.ApiError("You do not have permission to perform this action", utils_1.HttpStatusCode.FORBIDDEN));
          }
          next();
        };
      };
    };
    exports2.Protect = Protect3;
  }
});

// libs/protect/dist/index.js
var require_dist6 = __commonJS({
  "libs/protect/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_constants(), exports2);
    tslib_1.__exportStar(require_CookieService(), exports2);
    tslib_1.__exportStar(require_protect(), exports2);
  }
});

// libs/emails/dist/lib/transporter/SendMail.js
var require_SendMail = __commonJS({
  "libs/emails/dist/lib/transporter/SendMail.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SendEmail = void 0;
    var tslib_1 = require("tslib");
    var configs_1 = require_dist();
    var ejs_1 = tslib_1.__importDefault(require("ejs"));
    var nodemailer_1 = tslib_1.__importDefault(require("nodemailer"));
    var path_1 = tslib_1.__importDefault(require("path"));
    var SendEmail2 = class {
      data;
      constructor(data) {
        this.data = data;
      }
      transporter = nodemailer_1.default.createTransport({
        host: configs_1.config.EMAIL_HOST,
        port: Number(configs_1.config.EMAIL_PORT),
        secure: true,
        auth: {
          user: configs_1.config.EMAIL_USERNAME,
          pass: configs_1.config.EMAIL_PASSWORD
        }
      });
      send = async (template, subject) => {
        const maxRetries = 3;
        let attempt = 0;
        while (attempt < maxRetries) {
          try {
            await this.transporter.sendMail({
              from: `Jsdev Robin <${configs_1.config.EMAIL_FROM}>`,
              to: this.data.user.email,
              subject,
              html: await ejs_1.default.renderFile(configs_1.config.NODE_ENV !== "production" ? path_1.default.join(process.cwd(), "libs/emails/src/lib/templates", `${template}.ejs`) : path_1.default.join(process.cwd(), "templates", `${template}.ejs`), {
                data: { ...this.data },
                subject
              })
            });
            return;
          } catch {
            attempt++;
            if (attempt === maxRetries) {
              console.log("Error sending email after retries");
            }
          }
        }
      };
      async verifyEmail() {
        await this.send("verifyEmail", "Email verify");
      }
      async forgotPassword() {
        await this.send("forgotPassword", "Forgot password request");
      }
      async emailChangeRequest() {
        await this.send("emailChangeRequest", "Email Address Change Notification");
      }
      async emailChangeAlert() {
        await this.send("emailChangeAlert", "Email Change Alert");
      }
    };
    exports2.SendEmail = SendEmail2;
  }
});

// libs/emails/dist/index.js
var require_dist7 = __commonJS({
  "libs/emails/dist/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var tslib_1 = require("tslib");
    tslib_1.__exportStar(require_SendMail(), exports2);
  }
});

// apps/auth/src/main.ts
var import_cloud5 = __toESM(require_dist2());
var import_configs10 = __toESM(require_dist());
var import_http = __toESM(require("http"));
var import_socket = require("socket.io");

// apps/auth/src/app.ts
var import_cloud3 = __toESM(require_dist2());
var import_configs8 = __toESM(require_dist());
var import_middlewares6 = __toESM(require_dist4());
var import_utils6 = __toESM(require_dist3());
var import_body_parser = __toESM(require("body-parser"));
var import_connect_redis = require("connect-redis");
var import_cookie_parser = __toESM(require("cookie-parser"));
var import_cors = __toESM(require("cors"));
var import_express4 = __toESM(require("express"));
var import_express_session = __toESM(require("express-session"));
var import_express_useragent = __toESM(require("express-useragent"));
var import_ipinfo_express = __toESM(require("ipinfo-express"));
var import_morgan = __toESM(require("morgan"));
var import_os = __toESM(require("os"));
var import_passport4 = __toESM(require("passport"));

// apps/auth/src/middleware/passport/passport.ts
var import_passport = __toESM(require("passport"));
var import_passport_github2 = require("passport-github2");
var import_passport_google_oauth20 = require("passport-google-oauth20");
var import_passport_facebook = require("passport-facebook");
var import_passport_twitter = require("passport-twitter");
var import_configs = __toESM(require_dist());
var import_passport_discord = require("passport-discord");
var strategiesConfig = {
  google: {
    clientID: import_configs.config.GOOGLE_CLIENT_ID,
    clientSecret: import_configs.config.GOOGLE_CLIENT_SECRET,
    callbackURL: `${import_configs.config.AUTH_SERVER_ORIGIN}/api/v1/auth/oauth/google/callback`,
    scope: ["profile", "email"]
  },
  github: {
    clientID: import_configs.config.GITHUB_CLIENT_ID,
    clientSecret: import_configs.config.GITHUB_CLIENT_SECRET,
    callbackURL: `${import_configs.config.AUTH_SERVER_ORIGIN}/api/v1/auth/oauth/github/callback`,
    scope: ["profile", "email"]
  },
  facebook: {
    clientID: import_configs.config.FACEBOOK_CLIENT_ID,
    clientSecret: import_configs.config.FACEBOOK_CLIENT_SECRET,
    callbackURL: `${import_configs.config.AUTH_SERVER_ORIGIN}/api/v1/auth/oauth/facebook/callback`,
    profileFields: ["id", "displayName", "photos", "email"]
  },
  twitter: {
    consumerKey: import_configs.config.CONSUMER_KEY,
    consumerSecret: import_configs.config.CONSUMER_SECRET,
    callbackURL: `${import_configs.config.AUTH_SERVER_ORIGIN}/api/v1/auth/oauth/twitter/callback`,
    profileFields: ["id", "displayName", "photos", "email", "profile"],
    includeEmail: true
  },
  discord: {
    clientID: import_configs.config.DISCORD_CLIENT_ID,
    clientSecret: import_configs.config.DISCORD_CLIENT_SECRET,
    callbackURL: `${import_configs.config.AUTH_SERVER_ORIGIN}/api/v1/auth/oauth/discord/callback`,
    scope: ["identify", "email"]
  }
};
var handleOAuth = async (accessToken, refreshToken, profile, done) => {
  return done(null, profile);
};
var initializePassport = () => {
  import_passport.default.use(new import_passport_google_oauth20.Strategy(strategiesConfig.google, handleOAuth));
  import_passport.default.use(new import_passport_github2.Strategy(strategiesConfig.github, handleOAuth));
  import_passport.default.use(new import_passport_facebook.Strategy(strategiesConfig.facebook, handleOAuth));
  import_passport.default.use(new import_passport_twitter.Strategy(strategiesConfig.twitter, handleOAuth));
  import_passport.default.use(new import_passport_discord.Strategy(strategiesConfig.discord, handleOAuth));
};

// apps/auth/src/routes/adminRoutes.ts
var import_configs5 = __toESM(require_dist());
var import_express = __toESM(require("express"));
var import_multer = __toESM(require("multer"));

// apps/auth/src/controllers/adminAuthController.ts
var import_protect4 = __toESM(require_dist6());

// apps/auth/src/models/users/teamMemberModel.ts
var import_bcryptjs = require("bcryptjs");
var import_mongoose2 = require("mongoose");

// apps/auth/src/models/users/schemas/sessionSchema.ts
var import_mongoose = require("mongoose");
var SessionSchema = new import_mongoose.Schema(
  {
    token: String,
    deviceInfo: {
      deviceType: String,
      os: String,
      browser: String,
      userAgent: String
    },
    location: {
      city: String,
      country: String,
      lat: Number,
      lng: Number
    },
    ip: String,
    loggedInAt: { type: Date, default: Date.now },
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 3 * 24 * 60 * 60 * 1e3)
    },
    revoked: { type: Boolean, default: false },
    revokedAt: Date,
    lastActivityAt: { type: Date, default: Date.now },
    riskScore: { type: Number, default: 0 },
    trustedDevice: { type: Boolean, default: false },
    status: { type: Boolean, default: true }
  },
  { _id: false }
);

// apps/auth/src/models/users/teamMemberModel.ts
var TeamMemberSchema = new import_mongoose2.Schema(
  {
    personalInfo: {
      familyName: { type: String },
      givenName: { type: String },
      email: { type: String, unique: true },
      phone: { type: String },
      dateOfBirth: { type: Date },
      gender: {
        type: String,
        enum: ["male", "female", "other", ""],
        default: ""
      },
      nationality: { type: String },
      address: { type: String },
      avatar: {
        public_id: { type: String },
        url: { type: String }
      },
      socialLinks: {
        facebook: String,
        twitter: String,
        instagram: String,
        youtube: String
      },
      emergencyContacts: {
        type: [
          {
            name: { type: String },
            phone: { type: String },
            relation: { type: String }
          }
        ],
        select: false
      }
    },
    authentication: {
      password: { type: String, select: false },
      isVerified: { type: Boolean, default: false },
      passKeys: {
        hasPasskeys: { type: Boolean, default: false },
        passkeyCount: { type: Number, default: 0 },
        lastPasskeyUsed: { type: Date }
      },
      twoFA: {
        enabled: { type: Boolean, default: false },
        backupCodes: {
          type: [
            {
              salt: { type: String, required: true, select: false },
              iv: { type: String, required: true, select: false },
              data: { type: String, required: true, select: false }
            }
          ],
          select: false,
          _id: false
        },
        secret: {
          type: {
            salt: { type: String },
            iv: { type: String },
            data: { type: String }
          },
          select: false,
          _id: false
        }
      },
      oauth: {
        type: [
          {
            _id: false,
            provider: {
              type: String,
              enum: [
                "jwt",
                "google",
                "github",
                "twitter",
                "facebook",
                "discord",
                "linkedin"
              ],
              default: "jwt"
            },
            email: { type: String },
            _raw: { type: import_mongoose2.Schema.Types.Mixed, select: false }
          }
        ],
        default: []
      }
    },
    role: {
      type: String,
      default: "admin",
      required: true,
      immutable: true
    },
    sessions: {
      type: [SessionSchema],
      select: false
    }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform(_, ret) {
        const r = ret;
        delete r.authentication?.password;
        return r;
      }
    },
    toObject: {
      virtuals: true,
      versionKey: false,
      transform(_, ret) {
        const r = ret;
        delete r.authentication?.password;
        return r;
      }
    }
  }
);
TeamMemberSchema.virtual("personalInfo.displayName").get(function() {
  return `${this.personalInfo.familyName} ${this.personalInfo.givenName}`.trim();
});
TeamMemberSchema.pre(
  "save",
  async function(next) {
    try {
      if (!this.isModified("authentication.password"))
        return next();
      this.authentication.password = await (0, import_bcryptjs.hash)(
        String(this.authentication.password),
        12
      );
      next();
    } catch (error) {
      next(error);
    }
  }
);
TeamMemberSchema.methods.isPasswordValid = async function(candidatePassword) {
  return await (0, import_bcryptjs.compare)(candidatePassword, this.authentication.password ?? "");
};
var TeamMember = (0, import_mongoose2.model)(
  "TeamMember",
  TeamMemberSchema
);

// apps/auth/src/services/auth/AuthServices.ts
var import_cloud2 = __toESM(require_dist2());
var import_configs4 = __toESM(require_dist());
var import_emails = __toESM(require_dist7());
var import_middlewares3 = __toESM(require_dist4());
var import_protect3 = __toESM(require_dist6());
var import_security4 = __toESM(require_dist5());
var import_utils3 = __toESM(require_dist3());
var import_server = require("@simplewebauthn/server");
var import_jsonwebtoken3 = __toESM(require("jsonwebtoken"));
var import_mongoose5 = __toESM(require("mongoose"));
var import_qrcode = __toESM(require("qrcode"));
var import_speakeasy = __toESM(require("speakeasy"));

// apps/auth/src/models/passkeys/passkeyModel.ts
var import_mongoose3 = require("mongoose");
var Passkeys = (ref) => {
  const passkeySchema = new import_mongoose3.Schema(
    {
      user: {
        type: import_mongoose3.Schema.Types.ObjectId,
        ref,
        required: true
      },
      name: { type: String },
      device: { type: String },
      browser: { type: String },
      formFactor: { type: String },
      webAuthnUserID: { type: String, required: true },
      credentialID: { type: String, required: true, unique: true },
      id: { type: String, required: true, unique: true },
      publicKey: { type: String, required: true },
      counter: { type: Number, required: true },
      transports: { type: [String], required: true },
      deviceType: { type: String, required: true },
      backedUp: { type: Boolean, required: true }
    },
    { timestamps: true }
  );
  return import_mongoose3.models.Passkey || (0, import_mongoose3.model)("Passkey", passkeySchema);
};

// apps/auth/src/models/password/passwordChangeModel.ts
var import_security = __toESM(require_dist5());
var import_mongoose4 = require("mongoose");
var passwordForgotSchema = new import_mongoose4.Schema({
  userId: {
    type: String,
    required: true,
    unique: true
  },
  token: {
    type: String,
    required: true,
    unique: true
  },
  passwordChangedAt: {
    type: Date,
    select: false
  },
  passwordResetExpires: Date,
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 600
  }
});
passwordForgotSchema.methods.createResetToken = function(id) {
  const resetToken = import_security.Crypto.randomHexString();
  this.token = import_security.Crypto.hash(resetToken);
  this.passwordResetExpires = Date.now() + 10 * 60 * 1e3;
  this.userId = id;
  return resetToken;
};
var PasswordForgotModel = (0, import_mongoose4.model)(
  "PasswordForgot",
  passwordForgotSchema
);

// apps/auth/src/services/auth/engine/AuthEngine.ts
var import_cloud = __toESM(require_dist2());
var import_configs3 = __toESM(require_dist());
var import_middlewares2 = __toESM(require_dist4());
var import_protect2 = __toESM(require_dist6());
var import_security3 = __toESM(require_dist5());
var import_utils2 = __toESM(require_dist3());
var import_crypto2 = require("crypto");
var import_jsonwebtoken2 = __toESM(require("jsonwebtoken"));

// apps/auth/src/services/auth/engine/TokenService.ts
var import_configs2 = __toESM(require_dist());
var import_middlewares = __toESM(require_dist4());
var import_protect = __toESM(require_dist6());
var import_security2 = __toESM(require_dist5());
var import_utils = __toESM(require_dist3());
var import_crypto = require("crypto");
var import_jsonwebtoken = __toESM(require("jsonwebtoken"));
var TokenService = class extends import_protect.CookieService {
  tokenSignature(req, user) {
    return {
      ip: import_security2.Crypto.hmac(String(req.ip)),
      id: user.id,
      role: user.role,
      browser: import_security2.Crypto.hmac(String(req.useragent?.browser)),
      device: import_security2.Crypto.hmac(String(req.useragent?.os))
    };
  }
  checkTokenSignature(decoded, req) {
    if (!decoded)
      return true;
    const compare4 = (a, b) => {
      const aBuf = Buffer.from(a);
      const bBuf = Buffer.from(b);
      if (aBuf.length !== bBuf.length)
        return false;
      return (0, import_crypto.timingSafeEqual)(
        aBuf,
        bBuf
      );
    };
    return !compare4(decoded.device, import_security2.Crypto.hmac(String(req.useragent?.os))) || !compare4(decoded.browser, import_security2.Crypto.hmac(String(req.useragent?.browser)));
  }
  rotateToken = (req, payload) => {
    try {
      const { id, role, remember } = payload;
      const clientSignature = this.tokenSignature(req, {
        id,
        role
      });
      const accessToken = import_jsonwebtoken.default.sign(
        { ...clientSignature },
        import_configs2.config.ACCESS_TOKEN,
        {
          expiresIn: `${import_protect.ACCESS_TTL}m`,
          algorithm: "HS256"
        }
      );
      const refreshToken = import_jsonwebtoken.default.sign(
        {
          ...clientSignature,
          remember,
          token: import_security2.Crypto.hmac(accessToken)
        },
        import_configs2.config.REFRESH_TOKEN,
        {
          expiresIn: `${import_protect.REFRESH_TTL}d`,
          algorithm: "HS256"
        }
      );
      const protectToken = import_jsonwebtoken.default.sign(
        {
          ...clientSignature,
          remember,
          token: import_security2.Crypto.hmac(accessToken)
        },
        import_configs2.config.PROTECT_TOKEN,
        {
          expiresIn: `${import_protect.PROTECT_TTL}d`,
          algorithm: "HS256"
        }
      );
      return [accessToken, refreshToken, protectToken];
    } catch {
      throw new import_middlewares.ApiError(
        "Failed to generate session tokens. Please try again.",
        import_utils.HttpStatusCode.INTERNAL_SERVER_ERROR
      );
    }
  };
  get tokenToolkit() {
    return {
      tokenSignature: this.tokenSignature.bind(this),
      checkTokenSignature: this.checkTokenSignature.bind(this),
      rotateToken: this.rotateToken.bind(this)
    };
  }
};

// apps/auth/src/services/auth/engine/AuthEngine.ts
var AuthEngine = class extends TokenService {
  getDeviceInfo = (req) => {
    const ua = req.useragent;
    const deviceType = ua?.isSmartTV ? "smart-tv" : ua?.isBot ? "bot" : ua?.isMobileNative ? "mobile-native" : ua?.isMobile ? "mobile" : ua?.isTablet ? "tablet" : ua?.isAndroidTablet ? "android-tablet" : ua?.isiPad ? "ipad" : ua?.isiPhone ? "iphone" : ua?.isiPod ? "ipod" : ua?.isKindleFire ? "kindle-fire" : ua?.isDesktop ? "desktop" : ua?.isWindows ? "windows" : ua?.isMac ? "mac" : ua?.isLinux ? "linux" : ua?.isChromeOS ? "chromeos" : ua?.isRaspberry ? "raspberry-pi" : "unknown";
    return {
      deviceType,
      os: ua?.os ?? "unknown",
      version: ua?.version ?? "unknown",
      browser: ua?.browser ?? "unknown",
      userAgent: req.headers["user-agent"] ?? "unknown",
      ip: req.ip,
      date: Date.now(),
      ...this.getLocationInfo(req)
    };
  };
  getLocationInfo = (req) => ({
    city: req.ipinfo?.city || "unknown",
    country: req.ipinfo?.country || "unknown",
    lat: Number(req.ipinfo?.loc?.split(",")[0]) || 0,
    lng: Number(req.ipinfo?.loc?.split(",")[1]) || 0
  });
  creatOtp = async (req, data) => {
    try {
      const otpMin = Math.pow(10, 6 - 1);
      const otpMax = Math.pow(10, 6) - 1;
      const solidOTP = (0, import_crypto2.randomInt)(otpMin, otpMax);
      const encrypted = await import_security3.Crypto.cipheriv(
        {
          ...data,
          solidOTP,
          ip: req.ip
        },
        import_configs3.config.CRYPTO_SECRET
      );
      const token = import_jsonwebtoken2.default.sign({ encrypted }, import_configs3.config.ACTIVATION_SECRET, {
        expiresIn: "10m"
      });
      return { token, solidOTP };
    } catch {
      throw new import_middlewares2.ApiError(
        "Failed to create OTP. Please try again.",
        import_utils2.HttpStatusCode.INTERNAL_SERVER_ERROR
      );
    }
  };
  storeSession = async (req, payload) => {
    try {
      const { user, accessToken } = payload;
      const { _id } = user;
      const hashedToken = import_security3.Crypto.hmac(String(accessToken));
      await Promise.all([
        (async () => {
          const p = import_cloud.nodeClient.multi();
          p.SADD(`${this.role}/${_id}:session`, hashedToken);
          p.json.SET(`${this.role}/${_id}`, "$", user.toObject());
          p.EXPIRE(`${this.role}/${_id}:session`, import_protect2.ACCESS_TTL * 24 * 60 * 60);
          p.EXPIRE(`${this.role}/${_id}`, import_protect2.REFRESH_TTL * 24 * 60 * 60);
          await p.exec();
        })(),
        // Update the MongoDB user document with session info
        this.model?.findByIdAndUpdate(
          { _id },
          {
            $push: {
              sessions: {
                token: hashedToken,
                deviceInfo: this.getDeviceInfo(req),
                location: this.getLocationInfo(req),
                ip: req.ip
              }
            }
          },
          { new: true }
        ).exec()
      ]);
    } catch {
      throw new import_middlewares2.ApiError(
        "Failed to store session",
        import_utils2.HttpStatusCode.INTERNAL_SERVER_ERROR
      );
    }
  };
  rotateSession = async (payload) => {
    try {
      const { id, oldToken, newToken } = payload;
      const hashedToken = import_security3.Crypto.hmac(String(newToken));
      await Promise.all([
        (async () => {
          const p = import_cloud.nodeClient.multi();
          p.SREM(`${this.role}/${id}:session`, String(oldToken));
          p.SADD(`${this.role}/${id}:session`, hashedToken);
          p.EXPIRE(`${this.role}/${id}:session`, import_protect2.REFRESH_TTL * 24 * 60 * 60);
          await p.exec();
        })(),
        // Update the MongoDB user document to replace the old token with the new hashed token
        this.model?.findByIdAndUpdate(
          { _id: id },
          {
            $set: {
              "sessions.$[elem].token": hashedToken
            }
          },
          {
            arrayFilters: [{ "elem.token": oldToken }],
            new: true
          }
        ).exec()
      ]);
    } catch {
      throw new import_middlewares2.ApiError(
        "Failed to rotate session. Please try again later.",
        import_utils2.HttpStatusCode.INTERNAL_SERVER_ERROR
      );
    }
  };
  removeASession = async (res, payload) => {
    try {
      const { id, token } = payload;
      await Promise.all([
        (async () => {
          const p = import_cloud.nodeClient.multi();
          p.SREM(`${this.role}/${id}:session`, token);
          const [rem] = await p.exec();
          if (Number(rem) !== 1) {
            throw new Error("Token not found in session set.");
          }
        })(),
        // Update the MongoDB user document to mark the session as inactive
        await this.model?.findByIdAndUpdate(
          { _id: id },
          {
            $set: {
              "sessions.$[elem].status": false
            }
          },
          {
            arrayFilters: [{ "elem.token": token }],
            new: true
          }
        ).exec()
      ]);
    } catch {
      throw new import_middlewares2.ApiError(
        "Failed to remove session. Please try again later.",
        import_utils2.HttpStatusCode.INTERNAL_SERVER_ERROR
      );
    }
  };
  resetSecurity = async (res, payload) => {
    try {
      const { id } = payload;
      await Promise.all([
        (async () => {
          const p = import_cloud.nodeClient.multi();
          p.DEL(`${this.role}/${id}:session`);
          p.DEL(`${this.role}/${id}`);
          await p.exec();
        })(),
        // Remove all sessions from the MongoDB user document
        this.model?.updateOne(
          { _id: id },
          {
            $unset: {
              sessions: "",
              "authentication.passKeys": ""
            },
            $set: {
              "authentication.twoFA.enabled": false,
              "authentication.twoFA.backupCodes": [],
              "authentication.twoFA.secret": null
            }
          }
        ).exec(),
        Passkeys("Seller").deleteMany({ user: id })
      ]);
      this.clearAllCookies(res);
    } catch {
      throw new import_middlewares2.ApiError(
        "Failed to remove all sessions.",
        import_utils2.HttpStatusCode.INTERNAL_SERVER_ERROR
      );
    }
  };
  removeOtherSessions = async (req, payload) => {
    try {
      const { id } = payload;
      const token = import_security3.Crypto.hmac(
        req.signedCookies[this.getCookieNames().access]
      );
      await Promise.all([
        (async () => {
          const p = import_cloud.nodeClient.multi();
          p.DEL(`${this.role}/${id}:session`);
          p.SADD(`${this.role}/${id}:session`, token);
          await p.exec();
        })(),
        // Update the MongoDB user document to remove all other sessions
        this.model?.updateOne(
          { _id: id },
          {
            $pull: {
              sessions: {
                token: { $ne: token }
              }
            }
          }
        ).exec()
      ]);
    } catch {
      throw new import_middlewares2.ApiError(
        "Failed to clear other sessions.",
        import_utils2.HttpStatusCode.INTERNAL_SERVER_ERROR
      );
    }
  };
  pending2FA = async (res, payload) => {
    try {
      const { id, remember, password } = payload;
      const encrypted = await import_security3.Crypto.cipheriv(
        {
          id,
          remember,
          password
        },
        import_configs3.config.CRYPTO_SECRET
      );
      const token = import_jsonwebtoken2.default.sign({ encrypted }, import_configs3.config.ACTIVATION_SECRET, {
        expiresIn: "5m"
      });
      res.cookie(...this.createCookie("pending2FA", token, false));
    } catch {
      throw new import_middlewares2.ApiError(
        "Failed to create OTP. Please try again.",
        import_utils2.HttpStatusCode.INTERNAL_SERVER_ERROR
      );
    }
  };
  encryptBackupCodes = async (codes) => {
    try {
      return await Promise.all(
        codes.map(async (plain) => {
          const encrypted = await import_security3.Crypto.cipheriv(plain, import_configs3.config.CRYPTO_SECRET);
          return {
            salt: encrypted.salt,
            iv: encrypted.iv,
            data: encrypted.data
          };
        })
      );
    } catch {
      throw new import_middlewares2.ApiError(
        "Failed to encrypt backup codes.",
        import_utils2.HttpStatusCode.INTERNAL_SERVER_ERROR
      );
    }
  };
  decryptBackupCodes = async (codes) => {
    try {
      return await Promise.all(
        codes.map(async (encrypted) => {
          const decrypted = await import_security3.Crypto.decipheriv(
            encrypted,
            import_configs3.config.CRYPTO_SECRET
          );
          return decrypted;
        })
      );
    } catch {
      throw new import_middlewares2.ApiError(
        "Failed to decrypt backup codes.",
        import_utils2.HttpStatusCode.INTERNAL_SERVER_ERROR
      );
    }
  };
  recoveryCodes = (count = 16, codeLength = 12) => {
    return Array.from(
      { length: count },
      () => (0, import_crypto2.randomBytes)(Math.ceil(codeLength / 2)).toString("base64").replace(/[^A-Z0-9]/gi, "").substring(0, codeLength).toUpperCase().replace(/(.{4})(?=.)/g, "$1-")
    );
  };
  formatBackupCode = (code, chunkSize = 4) => {
    const cleaned = code.replace(/-/g, "");
    return cleaned.replace(new RegExp(`(.{${chunkSize}})(?=.)`, "g"), "$1-");
  };
  getPending2FAUser = async (req, res) => {
    const { encrypted } = import_jsonwebtoken2.default.verify(
      req.cookies[this.getCookieNames().pending2FA],
      import_configs3.config.ACTIVATION_SECRET
    );
    const { id, remember, password } = await import_security3.Crypto.decipheriv(encrypted, import_configs3.config.CRYPTO_SECRET);
    const [secureUser, basicUser] = await Promise.all([
      this.model?.findById({ _id: id }).select("authentication.twoFA authentication.password"),
      this.model?.findById({ _id: id })
    ]);
    if (!secureUser || !basicUser || !await secureUser.isPasswordValid(password)) {
      this.clearCookie(res, "pending2FA");
      return null;
    }
    return { secureUser, basicUser, remember };
  };
  setCacheUser = async (user) => {
    const p = import_cloud.nodeClient.multi();
    p.json.SET(
      `${this.role}/${user?._id}`,
      "$",
      JSON.parse(JSON.stringify(user?.toObject()))
    );
    p.EXPIRE(`${this.role}/${user?._id}`, import_protect2.REFRESH_TTL * 24 * 60 * 60);
    await p.exec();
  };
  get engineToolkit() {
    return {
      getDeviceInfo: this.getDeviceInfo.bind(this),
      getLocationInfo: this.getLocationInfo.bind(this),
      creatOtp: this.creatOtp.bind(this),
      storeSession: this.storeSession.bind(this),
      rotateSession: this.rotateSession.bind(this),
      removeASession: this.removeASession.bind(this),
      resetSecurity: this.resetSecurity.bind(this),
      removeOtherSessions: this.removeOtherSessions.bind(this),
      pending2FA: this.pending2FA.bind(this),
      setCacheUser: this.setCacheUser.bind(this)
    };
  }
};

// apps/auth/src/services/auth/AuthServices.ts
var AuthService = class extends AuthEngine {
  PassKeys;
  constructor(options) {
    super(options);
    this.PassKeys = Passkeys(
      options.role.charAt(0).toUpperCase() + options.role.slice(1).toLowerCase()
    );
  }
  signup = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const { familyName, givenName, email, password } = req.body;
      const userExists = await this.model?.findOne({
        $or: [
          { "personalInfo.email": email },
          { "authentication.oauth.email": email }
        ]
      }).lean().exec();
      if (userExists) {
        return next(
          new import_middlewares3.ApiError(
            "This email is already registered. Use a different email address.",
            import_utils3.HttpStatusCode.BAD_REQUEST
          )
        );
      }
      const data = {
        familyName,
        givenName,
        email,
        password
      };
      const { token, solidOTP } = await this.creatOtp(req, data);
      const mailPayload = {
        user: {
          name: familyName,
          email
        },
        otp: solidOTP
      };
      await new import_emails.SendEmail(mailPayload).verifyEmail().then(() => {
        res.status(import_utils3.HttpStatusCode.OK).json({
          status: import_utils3.Status.SUCCESS,
          message: "Verification code sent successfully to your email address.",
          data: {
            token
          }
        });
      }).catch(() => {
        return next(
          new import_middlewares3.ApiError(
            "An error occurred while sending the verification email. Please try again later.",
            import_utils3.HttpStatusCode.INTERNAL_SERVER_ERROR
          )
        );
      });
    }
  );
  verify = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const { otp, token } = req.body;
      const { encrypted } = import_jsonwebtoken3.default.verify(token, import_configs4.config.ACTIVATION_SECRET);
      const { familyName, givenName, email, password, solidOTP } = await import_security4.Crypto.decipheriv(encrypted, import_configs4.config.CRYPTO_SECRET);
      const aBuf = String(solidOTP);
      const bBuf = String(otp);
      const correctOTP = import_security4.Crypto.safeCompare(aBuf, bBuf);
      if (!correctOTP) {
        return next(
          new import_middlewares3.ApiError(
            "The OTP you entered does not match. Please double-check the code and try again.",
            import_utils3.HttpStatusCode.BAD_REQUEST
          )
        );
      }
      const payload = {
        personalInfo: {
          familyName,
          givenName,
          email
        },
        authentication: {
          password,
          isVerified: true
        },
        role: this.role
      };
      await this.model?.create(payload);
      res.status(import_utils3.HttpStatusCode.CREATED).json({
        status: import_utils3.Status.SUCCESS,
        message: "Your account has been successfully verified."
      });
    }
  );
  signin = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const { email, password, remember } = req.body;
      const user = await this.model?.findOne({ "personalInfo.email": email }).select("+authentication.password +authentication.twoFA.enabled +role").exec();
      if (!user || !await user.isPasswordValid(password)) {
        return next(
          new import_middlewares3.ApiError(
            "Incorrect email or password. Please check your credentials and try again.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      if (user?.authentication?.twoFA.enabled) {
        await this.pending2FA(res, {
          id: user.id,
          remember,
          password
        });
        res.status(import_utils3.HttpStatusCode.OK).json({
          status: import_utils3.Status.SUCCESS,
          message: "Sign-in successful. Please complete two-factor authentication.",
          data: {
            enable2fa: true
          }
        });
        return;
      }
      user.authentication.password = void 0;
      req.self = user;
      req.remember = remember;
      next();
    }
  );
  createSession = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const user = req.self;
      const remember = req.remember;
      const [accessToken, refreshToken, protectToken] = this.rotateToken(req, {
        id: user.id,
        role: user.role,
        remember
      });
      res.cookie(...this.createCookie("access", accessToken, remember));
      res.cookie(...this.createCookie("refresh", refreshToken, remember));
      res.cookie(...this.createCookie("protect", protectToken, remember));
      this.clearCookie(res, "pending2FA");
      await this.storeSession(req, { user, accessToken });
      try {
        res.status(import_utils3.HttpStatusCode.OK).json({
          status: import_utils3.Status.SUCCESS,
          message: `Welcome back ${user?.personalInfo.familyName}.`,
          data: {
            role: user?.role
          }
        });
      } catch (error) {
        if (!res.headersSent) {
          this.clearAllCookies(res);
        }
        next(error);
      }
    }
  );
  refreshToken = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const refreshCookie = req.cookies[this.getCookieNames().refresh];
      if (!refreshCookie) {
        return this.sessionUnauthorized(res, next);
      }
      try {
        const decode = import_jsonwebtoken3.default.verify(
          refreshCookie,
          import_configs4.config.REFRESH_TOKEN
        );
        if (this.checkTokenSignature(decode, req)) {
          return this.sessionUnauthorized(res, next);
        }
        const { remember, id, role, token } = decode;
        const [accessToken, refreshToken, protectToken] = this.rotateToken(
          req,
          {
            id,
            role,
            remember
          }
        );
        res.cookie(...this.createCookie("access", accessToken, remember));
        res.cookie(...this.createCookie("refresh", refreshToken, remember));
        res.cookie(...this.createCookie("protect", protectToken, remember));
        const oldToken = token;
        const newToken = accessToken;
        await this.rotateSession({
          id,
          oldToken,
          newToken
        });
        res.status(200).json({
          status: import_utils3.Status.SUCCESS,
          message: "Token refreshed successfully."
        });
      } catch (error) {
        if (!res.headersSent) {
          this.clearAllCookies(res);
        }
        next(error);
      }
    }
  );
  signout = (0, import_utils3.catchAsync)(
    async (req, res) => {
      const accessToken = req.signedCookies[this.getCookieNames().access];
      const user = req.self;
      await this.removeASession(res, {
        id: user.id,
        token: import_security4.Crypto.hmac(accessToken)
      });
      this.clearAllCookies(res);
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "You have been successfully signed out."
      });
    }
  );
  signoutSession = (0, import_utils3.catchAsync)(
    async (req, res) => {
      const { token } = req.params;
      const user = req.self;
      await this.removeASession(res, {
        id: user.id,
        token
      });
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "You have been successfully logged out."
      });
    }
  );
  signoutAllSession = (0, import_utils3.catchAsync)(
    async (req, res) => {
      const user = req.self;
      await this.removeOtherSessions(req, {
        id: user.id
      });
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "You have been successfully logged out."
      });
    }
  );
  getProfile = (0, import_utils3.catchAsync)(
    async (req, res) => {
      const user = req.self;
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "Profile retrieved successfully",
        data: {
          user
        }
      });
    }
  );
  updateProfile = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const file = req.file;
      const publicId = req.self.personalInfo?.avatar?.public_id;
      const user = await this.model?.findById(req.self._id);
      if (!user) {
        return next(
          new import_middlewares3.ApiError("Oops! User does not exist", import_utils3.HttpStatusCode.NOT_FOUND)
        );
      }
      Object.assign(user.personalInfo, req.body.personalInfo);
      if (file) {
        const result = await import_cloud2.CloudinaryService.upload(file.buffer);
        await import_cloud2.CloudinaryService.delete(publicId);
        user.personalInfo.avatar = {
          url: result?.url,
          public_id: result?.public_id
        };
      }
      await user.save();
      await this.setCacheUser(user);
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "Your profile updated successfully"
      });
    }
  );
  sessions = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const user = await this.model?.aggregate([
        {
          $match: { _id: new import_mongoose5.default.Types.ObjectId(req.self.id) }
        },
        {
          $project: {
            sessions: {
              $sortArray: {
                input: "$sessions",
                sortBy: { loggedInAt: -1 }
              }
            }
          }
        }
      ]);
      if (!user) {
        return next(
          new import_middlewares3.ApiError(
            "No user found. Please log in again to access your account.",
            import_utils3.HttpStatusCode.NOT_FOUND
          )
        );
      }
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "User sessions retrieved successfully",
        data: {
          sessions: user[0]?.sessions ?? []
        }
      });
    }
  );
  startRegistration = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const user = req.self;
      if (!user) {
        return next(
          new import_middlewares3.ApiError(
            "Your session may have expired. Please log in again.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      const userPasskeys = await this.PassKeys.find({ user: user._id });
      const options = await (0, import_server.generateRegistrationOptions)({
        rpName: import_configs4.config.RP_NAME,
        rpID: import_configs4.config.RP_ID,
        userName: user.personalInfo.email,
        userID: Uint8Array.from(new TextEncoder().encode(user.id)),
        userDisplayName: user.personalInfo.displayName,
        attestationType: "none",
        excludeCredentials: userPasskeys.map((passkey) => ({
          id: passkey.credentialID,
          transports: passkey.transports
        })),
        authenticatorSelection: {
          residentKey: "preferred",
          userVerification: "preferred",
          authenticatorAttachment: "platform"
        },
        preferredAuthenticatorType: "localDevice"
      });
      await import_cloud2.nodeClient.setEx(
        `reg_challenge:${user._id}`,
        300,
        JSON.stringify({ challenge: options.challenge })
      );
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "Ready to set up your passkey. Follow the next steps to complete registration.",
        data: options
      });
    }
  );
  finishRegistration = (origin) => (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const { credential } = req.body;
      const user = req.self;
      const storedChallenge = await import_cloud2.nodeClient.get(
        `reg_challenge:${user._id}`
      );
      if (!storedChallenge) {
        return next(
          new import_middlewares3.ApiError(
            "No registration challenge found. Please restart the registration process.",
            import_utils3.HttpStatusCode.NOT_FOUND
          )
        );
      }
      const { challenge } = JSON.parse(storedChallenge);
      const verification = await (0, import_server.verifyRegistrationResponse)({
        response: credential,
        expectedChallenge: challenge,
        expectedOrigin: origin,
        expectedRPID: import_configs4.config.RP_ID
      });
      const { verified, registrationInfo } = verification;
      if (!verified || !registrationInfo) {
        return next(
          new import_middlewares3.ApiError(
            "Passkey registration could not be verified. Please try again.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      const {
        credential: regCredential,
        credentialDeviceType,
        credentialBackedUp
      } = registrationInfo;
      const device = this.getDeviceInfo(req);
      const newPasskey = new this.PassKeys({
        user: user._id,
        device: device.os,
        browser: device.browser,
        formFactor: device.deviceType,
        webAuthnUserID: new TextEncoder().encode(user._id.toString()),
        id: regCredential.id,
        publicKey: regCredential.publicKey,
        counter: regCredential.counter,
        transports: regCredential.transports,
        deviceType: credentialDeviceType,
        backedUp: credentialBackedUp,
        credentialID: regCredential.id
      });
      await newPasskey.save();
      const passkeyCount = await this.PassKeys.countDocuments({
        user: user._id
      });
      const newSession = await this.model?.findByIdAndUpdate(
        user._id,
        {
          $set: {
            "authentication.passKeys.hasPasskeys": true,
            "authentication.passKeys.passkeyCount": passkeyCount,
            "authentication.passKeys.lastPasskeyUsed": /* @__PURE__ */ new Date()
          }
        },
        { new: true }
      ).select("-authentication.password");
      const p = import_cloud2.nodeClient.multi();
      p.del(`reg_challenge:${user._id}`);
      p.json.SET(
        `${this.role}/${newSession?._id}`,
        "$",
        newSession.toObject()
      );
      p.EXPIRE(`${this.role}/${newSession?._id}`, import_protect3.REFRESH_TTL * 24 * 60 * 60);
      await p.exec();
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "Your passkey has been successfully registered and is ready to use."
      });
    }
  );
  startAuthentication = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const { email } = req.body;
      const user = await this.model?.findOne({ "personalInfo.email": email }).exec();
      if (!user) {
        return next(
          new import_middlewares3.ApiError(
            "No account found with this email. Please check and try again.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      if (!user.authentication.passKeys.hasPasskeys) {
        return next(
          new import_middlewares3.ApiError(
            "No passkeys are registered for this account. Please register a passkey first.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      const userPasskeys = await this.PassKeys.find({
        user: user._id
      });
      if (!userPasskeys || userPasskeys.length === 0) {
        return next(
          new import_middlewares3.ApiError(
            "No passkeys registered for this account. Please register a passkey first.",
            import_utils3.HttpStatusCode.BAD_REQUEST
          )
        );
      }
      const options = await (0, import_server.generateAuthenticationOptions)({
        rpID: import_configs4.config.RP_ID,
        allowCredentials: userPasskeys.map((passkey) => ({
          id: passkey.credentialID,
          transports: passkey.transports
        })),
        userVerification: "preferred"
      });
      await import_cloud2.nodeClient.setEx(
        `auth_challenge:${user._id}`,
        300,
        JSON.stringify({ challenge: options.challenge })
      );
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "Passkey authentication initiated! Follow the instructions to securely sign in.",
        data: {
          options,
          email
        }
      });
    }
  );
  finishAuthentication = (origin) => (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const { email, credential } = req.body;
      const user = await this.model?.findOne({ "personalInfo.email": email }).exec();
      if (!user) {
        return next(
          new import_middlewares3.ApiError(
            "No account found with this email. Please check and try again.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      if (!user.authentication.passKeys.hasPasskeys) {
        return next(
          new import_middlewares3.ApiError(
            "No passkeys are registered for this account. Please register a passkey first.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      const storedChallenge = await import_cloud2.nodeClient.get(
        `auth_challenge:${user._id}`
      );
      if (!storedChallenge) {
        return next(
          new import_middlewares3.ApiError("Challenge not found", import_utils3.HttpStatusCode.NOT_FOUND)
        );
      }
      const { challenge } = JSON.parse(storedChallenge);
      const passkey = await this.PassKeys.findOne({
        credentialID: credential.id,
        user: user._id
      });
      if (!passkey) {
        return next(
          new import_middlewares3.ApiError(
            "No passkeys are registered for this account. Please register a passkey first.",
            import_utils3.HttpStatusCode.NOT_FOUND
          )
        );
      }
      const verification = await (0, import_server.verifyAuthenticationResponse)({
        response: credential,
        expectedChallenge: challenge,
        expectedOrigin: origin,
        expectedRPID: import_configs4.config.RP_ID,
        credential: {
          id: passkey?.credentialID,
          publicKey: new Uint8Array(
            passkey?.publicKey.split(",").map(Number)
          ),
          counter: passkey?.counter,
          transports: passkey?.transports
        }
      });
      const { verified, authenticationInfo } = verification;
      if (!verified || !authenticationInfo) {
        return next(
          new import_middlewares3.ApiError(
            "Authentication verification failed",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      passkey.counter = authenticationInfo.newCounter;
      await passkey.save();
      const newSession = await this.model?.findByIdAndUpdate(
        user._id,
        {
          $set: {
            "authentication.passKeys.passkeyCount": authenticationInfo.newCounter,
            "authentication.passKeys.lastPasskeyUsed": /* @__PURE__ */ new Date()
          }
        },
        { new: true }
      ).select("-authentication.password");
      await import_cloud2.nodeClient.del(`auth_challenge:${user._id}`);
      req.self = newSession;
      req.remember = true;
      next();
    }
  );
  spyPasskeys = (0, import_utils3.catchAsync)(
    async (req, res) => {
      const user = req.self;
      const passkeys = await this.PassKeys.find({ user: user._id }).select(
        "name device browser formFactor createdAt"
      );
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "Passkey information retrieved successfully.",
        data: {
          passkeys
        }
      });
    }
  );
  unregisterPasskey = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const passkey = await this.PassKeys.findByIdAndDelete(req.params.id);
      if (!passkey) {
        return next(
          new import_middlewares3.ApiError(
            "No passkey found. Please try again.",
            import_utils3.HttpStatusCode.NOT_FOUND
          )
        );
      }
      const user = await this.model?.findByIdAndUpdate(
        req.self._id,
        [
          {
            $set: {
              "authentication.passKeys.passkeyCount": {
                $max: [
                  { $subtract: ["$authentication.passKeys.passkeyCount", 1] },
                  0
                ]
              }
            }
          },
          {
            $set: {
              "authentication.passKeys.hasPasskeys": {
                $gt: [
                  { $subtract: ["$authentication.passKeys.passkeyCount", 1] },
                  0
                ]
              }
            }
          }
        ],
        { new: true }
      );
      if (!user) {
        return next(
          new import_middlewares3.ApiError("Oops! User does not exist", import_utils3.HttpStatusCode.NOT_FOUND)
        );
      }
      await this.setCacheUser(user);
      res.status(import_utils3.HttpStatusCode.NO_CONTENT).send();
    }
  );
  startPasswordReset = (url) => (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const user = await this.model?.findOne({
        "personalInfo.email": req.body.email
      });
      if (!user) {
        return next(
          new import_middlewares3.ApiError(
            "If this email exists in our system, you will receive a password reset link shortly.",
            import_utils3.HttpStatusCode.OK
          )
        );
      }
      const resetEntry = new PasswordForgotModel();
      const resetToken = resetEntry.createResetToken(user.id);
      try {
        await resetEntry.save();
      } catch (error) {
        if (error instanceof import_mongoose5.default.mongo.MongoServerError && error.code === 11e3) {
          return next(
            new import_middlewares3.ApiError(
              "A password reset request already exists for this account. Please wait 10 minutes before requesting another reset link.",
              import_utils3.HttpStatusCode.CONFLICT
            )
          );
        }
        throw error;
      }
      const mailData = {
        user: {
          name: user.personalInfo.familyName,
          email: user.personalInfo.email
        },
        resetUrl: `${url}/forgot-password/${resetToken}/reset`,
        clientInfo: this.getDeviceInfo(req)
      };
      try {
        await new import_emails.SendEmail(mailData).forgotPassword();
        res.status(import_utils3.HttpStatusCode.OK).json({
          status: import_utils3.Status.SUCCESS,
          message: "Password reset link has been sent to your email. Please check your inbox (and spam folder) for instructions."
        });
      } catch {
        await PasswordForgotModel.findOneAndDelete({ userId: user.id });
        return next(
          new import_middlewares3.ApiError(
            "We encountered an issue sending the password reset email. Please try again in a few minutes.",
            import_utils3.HttpStatusCode.INTERNAL_SERVER_ERROR
          )
        );
      }
    }
  );
  finishPasswordReset = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const hashedToken = import_security4.Crypto.hash(req.params.token);
      const tokenDoc = await PasswordForgotModel.findOne({
        token: hashedToken,
        passwordResetExpires: { $gt: Date.now() }
      });
      if (!tokenDoc) {
        return next(
          new import_middlewares3.ApiError(
            "The password reset link has expired or is invalid. Please request a new one.",
            import_utils3.HttpStatusCode.BAD_REQUEST
          )
        );
      }
      const user = await this.model?.findById(tokenDoc.userId);
      if (!user) {
        return next(
          new import_middlewares3.ApiError(
            "The user associated with this password reset request was not found.",
            import_utils3.HttpStatusCode.NOT_FOUND
          )
        );
      }
      user.authentication.password = req.body.newPassword;
      await user.save();
      await PasswordForgotModel.deleteOne({ _id: tokenDoc._id });
      await this.resetSecurity(res, { id: user.id });
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "Your password has been successfully reset."
      });
    }
  );
  changePassword = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const { currentPassword, newPassword } = req.body;
      const user = await this.model?.findById(req.self?._id).select("+authentication.password");
      if (!await user?.isPasswordValid(currentPassword) || !user) {
        return next(
          new import_middlewares3.ApiError(
            "The current password you entered is incorrect. Please double-check and try again.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      if (await user.isPasswordValid(newPassword)) {
        return next(
          new import_middlewares3.ApiError(
            "New password must be different from the current password.",
            import_utils3.HttpStatusCode.BAD_REQUEST
          )
        );
      }
      user.authentication.password = newPassword;
      await user.save();
      await this.resetSecurity(res, {
        id: user?.id
      });
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "Your password has been updated successfully. Please use your new password the next time you log in."
      });
    }
  );
  start2FASetup = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const user = req.self;
      const secret = import_speakeasy.default.generateSecret({
        name: `Devmun:${import_security4.Crypto.hash(user?.personalInfo.email)}`
      });
      if (!secret.otpauth_url) {
        return next(
          new import_middlewares3.ApiError(
            "Failed to generate otpauth_url",
            import_utils3.HttpStatusCode.INTERNAL_SERVER_ERROR
          )
        );
      }
      const qrCodeDataUrl = await import_qrcode.default.toDataURL(secret.otpauth_url);
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: "success",
        message: "2FA setup generated successfully.",
        data: {
          secret: secret.base32,
          otpauth_url: secret.otpauth_url,
          qrCodeDataUrl
        }
      });
    }
  );
  finish2FASetup = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const { totp, secret } = req.body;
      const isVerified = import_speakeasy.default.totp.verify({
        secret,
        encoding: "base32",
        token: totp,
        window: 1
      });
      if (!isVerified) {
        return next(
          new import_middlewares3.ApiError(
            "Invalid or expired 2FA token.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      const encryptedKey = await import_security4.Crypto.cipheriv(secret, import_configs4.config.CRYPTO_SECRET);
      const codes = this.recoveryCodes();
      const encryptedCodes = await this.encryptBackupCodes(codes);
      const user = await this.model?.findByIdAndUpdate(
        req.self._id,
        {
          $set: {
            "authentication.twoFA.enabled": true,
            "authentication.twoFA.secret": encryptedKey,
            "authentication.twoFA.backupCodes": encryptedCodes
          }
        },
        { new: true }
      ).exec();
      if (!user) {
        return next(
          new import_middlewares3.ApiError(
            "Your session may have expired. Please log in again.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      const p = import_cloud2.nodeClient.multi();
      p.json.SET(
        `${this.role}/${user?._id}`,
        "$",
        JSON.parse(JSON.stringify(user?.toObject()))
      );
      p.EXPIRE(`${this.role}/${user?._id}`, import_protect3.REFRESH_TTL * 24 * 60 * 60);
      await p.exec();
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: "success",
        message: "2FA has been confirmed and enabled."
      });
    }
  );
  verify2FASignIn = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const { totp } = req.body;
      const data = await this.getPending2FAUser(req, res);
      if (!data) {
        return next(
          new import_middlewares3.ApiError(
            "Your 2FA session has expired. Please log in again to continue.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      const { secureUser, basicUser, remember } = data;
      const base32Secret = await import_security4.Crypto.decipheriv(
        secureUser?.authentication.twoFA.secret,
        import_configs4.config.CRYPTO_SECRET
      );
      const isVerified = import_speakeasy.default.totp.verify({
        secret: base32Secret ?? "",
        encoding: "base32",
        token: totp,
        window: 0
      });
      if (!isVerified) {
        return next(
          new import_middlewares3.ApiError(
            "Invalid or expired 2FA token. Check your Google Authenticator app and try again.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      this.clearCookie(res, "pending2FA");
      req.self = basicUser;
      req.remember = remember;
      next();
    }
  );
  remove2FA = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const user = await this.model?.findByIdAndUpdate(
        req.self.id,
        {
          $set: {
            "authentication.twoFA.enabled": false
          },
          $unset: {
            "authentication.twoFA.backupCodes": 1,
            "authentication.twoFA.secret": 1
          }
        },
        { new: true }
      );
      if (!user) {
        return next(
          new import_middlewares3.ApiError("Oops! User does not exist", import_utils3.HttpStatusCode.NOT_FOUND)
        );
      }
      await this.setCacheUser(user);
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: "success",
        message: "2FA removed successfully."
      });
    }
  );
  startBackupCodesSetup = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const user = await this.model?.findById(req.self._id);
      if (!user) {
        return next(
          new import_middlewares3.ApiError(
            "Your session may have expired. Please log in again.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      if (!user.authentication?.twoFA?.enabled) {
        return next(
          new import_middlewares3.ApiError(
            "Two-factor authentication is not enabled. Please enable 2FA first.",
            import_utils3.HttpStatusCode.BAD_REQUEST
          )
        );
      }
      const codes = this.recoveryCodes();
      const encryptedCodes = await this.encryptBackupCodes(codes);
      await this.model?.findByIdAndUpdate(
        req.self._id,
        {
          $set: {
            "authentication.twoFA.backupCodes": encryptedCodes
          }
        },
        { new: true }
      );
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: "success",
        message: "2FA backup codes generated successfully."
      });
    }
  );
  recoverBackupCodes = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const user = await this.model?.findById(req.self._id).select("authentication.twoFA.backupCodes");
      if (!user) {
        return next(
          new import_middlewares3.ApiError(
            "Your session may have expired. Please log in again.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      const decryptedCodes = await this.decryptBackupCodes(
        user.authentication.twoFA.backupCodes
      );
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: "success",
        message: "2FA backup codes retrieved successfully.",
        data: {
          codes: decryptedCodes
        }
      });
    }
  );
  verifyBackupCode = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const code = this.formatBackupCode(req.body.code);
      const data = await this.getPending2FAUser(req, res);
      if (!data) {
        return next(
          new import_middlewares3.ApiError(
            "Your 2FA session has expired. Please log in again to continue.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      const { secureUser, basicUser, remember } = data;
      const decryptedCodes = await this.decryptBackupCodes(
        secureUser.authentication.twoFA.backupCodes
      );
      if (!decryptedCodes.includes(code)) {
        return next(
          new import_middlewares3.ApiError(
            "Invalid backup code. Please try again.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      const remainingCodes = decryptedCodes.filter((c) => c !== code);
      const encryptedRemaining = await this.encryptBackupCodes(remainingCodes);
      secureUser.authentication.twoFA.backupCodes = encryptedRemaining;
      await secureUser.save();
      this.clearCookie(res, "pending2FA");
      req.self = basicUser;
      req.remember = remember;
      next();
    }
  );
  startEmailChange = (url) => (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const { newEmail, password } = req.body;
      const emailExists = await this.model?.findOne({ "personalInfo.email": newEmail }).exec();
      if (emailExists) {
        return next(
          new import_middlewares3.ApiError(
            "This email is already in use by another account.",
            import_utils3.HttpStatusCode.CONFLICT
          )
        );
      }
      const user = await this.model?.findById(req.self?._id).select("+authentication.password");
      if (!user || !await user.isPasswordValid(password)) {
        return next(
          new import_middlewares3.ApiError(
            "The current password you entered is incorrect. Please double-check and try again.",
            import_utils3.HttpStatusCode.UNAUTHORIZED
          )
        );
      }
      const clientMeta = {
        ip: req.ip,
        location: req.ipinfo?.location,
        device: req.useragent?.os,
        oldEmail: user.personalInfo.email,
        newEmail
      };
      const { token, solidOTP } = await this.creatOtp(req, clientMeta);
      const newEmailPayload = {
        user: {
          name: user.personalInfo.displayName,
          email: newEmail
        },
        url: `${url}/${token}`,
        ...clientMeta
      };
      const oldEmailPayload = {
        user: {
          name: user.personalInfo.displayName,
          email: user.personalInfo?.email
        },
        otp: solidOTP,
        ...clientMeta
      };
      await Promise.all([
        new import_emails.SendEmail(oldEmailPayload).emailChangeAlert(),
        new import_emails.SendEmail(newEmailPayload).emailChangeRequest()
      ]).then(() => {
        res.status(import_utils3.HttpStatusCode.OK).json({
          status: import_utils3.Status.SUCCESS,
          message: "Verification emails have been sent to both your old and new email addresses. Please check your inboxes to confirm the email update."
        });
      }).catch(() => {
        next(
          new import_middlewares3.ApiError(
            "An error occurred while sending the verification emails. Please try again later.",
            import_utils3.HttpStatusCode.INTERNAL_SERVER_ERROR
          )
        );
      });
    }
  );
  finishEmailChange = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const { code } = req.body;
      const token = String(req.params.token);
      const { encrypted } = import_jsonwebtoken3.default.verify(
        String(token),
        import_configs4.config.ACTIVATION_SECRET
      );
      const { oldEmail, newEmail, solidOTP } = await import_security4.Crypto.decipheriv(encrypted, import_configs4.config.CRYPTO_SECRET);
      const aBuf = String(code);
      const bBuf = String(solidOTP);
      const correctOTP = import_security4.Crypto.safeCompare(aBuf, bBuf);
      if (!correctOTP) {
        return next(
          new import_middlewares3.ApiError(
            "The OTP you entered does not match. Please double-check the code and try again.",
            import_utils3.HttpStatusCode.BAD_REQUEST
          )
        );
      }
      const user = await this.model?.findOneAndUpdate(
        { "personalInfo.email": oldEmail },
        { $set: { "personalInfo.email": newEmail } },
        { new: true }
      );
      if (!user) {
        return next(
          new import_middlewares3.ApiError(
            "User not found or already updated. Please request a new email change.",
            import_utils3.HttpStatusCode.NOT_FOUND
          )
        );
      }
      await this.resetSecurity(res, { id: user?.id });
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "Your email has been successfully updated."
      });
    }
  );
  disconnectOauth = (0, import_utils3.catchAsync)(
    async (req, res, next) => {
      const { email, provider } = req.body;
      const user = await this.model?.findByIdAndUpdate(
        req.self._id,
        {
          $pull: {
            "authentication.oauth": {
              provider,
              email
            }
          }
        },
        { new: true }
      );
      if (!user) {
        return next(
          new import_middlewares3.ApiError(
            "OAuth provider not found or already disconnected.",
            import_utils3.HttpStatusCode.OK
          )
        );
      }
      await this.setCacheUser(user);
      res.status(import_utils3.HttpStatusCode.OK).json({
        status: import_utils3.Status.SUCCESS,
        message: "OAuth provider has been successfully disconnected."
      });
    }
  );
};

// apps/auth/src/controllers/adminAuthController.ts
var adminAuthController = new AuthService({
  model: TeamMember,
  role: "admin"
});
var adminProtect = new import_protect4.Protect({
  role: "admin"
});

// apps/auth/src/middleware/socialAuthProvider.ts
var import_passport2 = __toESM(require("passport"));
var socialAuthProvider = (provider, role, _id) => (req, res, next) => {
  req.session.role = role;
  req.session._id = _id;
  import_passport2.default.authenticate(provider)(req, res, next);
};

// apps/auth/src/validations/authValidations.ts
var import_express_validator = require("express-validator");
var authValidations = {
  signup: [
    (0, import_express_validator.check)("familyName").trim().notEmpty().withMessage("First name is required").isLength({ min: 2, max: 32 }).withMessage("Must be 2-32 characters").custom(
      (value) => value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
    ).escape(),
    (0, import_express_validator.check)("givenName").trim().notEmpty().withMessage("Last name is required").isLength({ min: 2, max: 32 }).withMessage("Must be 2-32 characters").custom(
      (value) => value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
    ).escape(),
    (0, import_express_validator.check)("email").trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Please enter a valid email").normalizeEmail(),
    (0, import_express_validator.check)("password").notEmpty().withMessage("Password is required").isLength({ min: 8 }).withMessage("Must be at least 8 characters").matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/).withMessage(
      "Must contain uppercase, lowercase, number, and special character"
    ),
    (0, import_express_validator.check)("passwordConfirm").notEmpty().withMessage("Please confirm your password").custom((value, { req }) => value === req.body.password).withMessage("Passwords do not match")
  ],
  verify: [
    (0, import_express_validator.check)("otp").notEmpty().withMessage("Verification code is required").isNumeric().withMessage("Code must be numeric").isLength({ min: 6, max: 6 }).withMessage("Must be 6 digits"),
    (0, import_express_validator.check)("token").notEmpty().withMessage("Token is required")
  ],
  signin: [
    (0, import_express_validator.check)("email").trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Please enter a valid email").normalizeEmail(),
    (0, import_express_validator.check)("password").notEmpty().withMessage("Password is required"),
    (0, import_express_validator.check)("remember").optional().toBoolean()
  ],
  finishPasswordReset: [
    (0, import_express_validator.param)("token").trim().notEmpty().withMessage("Token is required"),
    (0, import_express_validator.check)("newPassword").notEmpty().withMessage("Password is required").isLength({ min: 8 }).withMessage("Must be at least 8 characters").matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/).withMessage(
      "Must contain uppercase, lowercase, number, and special character"
    ),
    (0, import_express_validator.check)("confirmNewPassword").notEmpty().withMessage("Please confirm your password").custom((value, { req }) => value === req.body.newPassword).withMessage("Passwords do not match")
  ],
  changePassword: [
    (0, import_express_validator.check)("currentPassword").notEmpty().withMessage("Current password is required"),
    (0, import_express_validator.check)("newPassword").notEmpty().withMessage("New password is required").isLength({ min: 8 }).withMessage("Must be at least 8 characters").matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/).withMessage(
      "Must contain uppercase, lowercase, number, and special character"
    ).custom((value, { req }) => value !== req.body.currentPassword).withMessage("New password must be different from current"),
    (0, import_express_validator.check)("confirmNewPassword").notEmpty().withMessage("Please confirm your new password").custom((value, { req }) => value === req.body.newPassword).withMessage("Passwords do not match")
  ],
  finishRegistration: [
    (0, import_express_validator.check)("credential.id").exists({ checkFalsy: true }).withMessage("id is required").isString().withMessage("id must be a string").matches(/^[A-Za-z0-9\-_]+$/).withMessage("id must be a valid Base64URL string"),
    (0, import_express_validator.check)("credential.rawId").exists({ checkFalsy: true }).withMessage("rawId is required").isString().withMessage("rawId must be a string").matches(/^[A-Za-z0-9\-_]+$/).withMessage("rawId must be a valid Base64URL string"),
    (0, import_express_validator.check)("credential.response").exists({ checkFalsy: true }).withMessage("response is required").isObject().withMessage("response must be an object"),
    (0, import_express_validator.check)("credential.response.clientDataJSON").exists({ checkFalsy: true }).withMessage("clientDataJSON is required").isString().withMessage("clientDataJSON must be a string").matches(/^[A-Za-z0-9\-_]+$/).withMessage("clientDataJSON must be a valid Base64URL string"),
    (0, import_express_validator.check)("credential.response.attestationObject").exists({ checkFalsy: true }).withMessage("attestationObject is required").isString().withMessage("attestationObject must be a string").matches(/^[A-Za-z0-9\-_]+$/).withMessage("attestationObject must be a valid Base64URL string"),
    (0, import_express_validator.check)("credential.authenticatorAttachment").optional().isIn(["platform", "cross-platform"]).withMessage(
      'authenticatorAttachment must be "platform" or "cross-platform"'
    ),
    (0, import_express_validator.check)("credential.clientExtensionResults").exists().withMessage("clientExtensionResults is required").isObject().withMessage("clientExtensionResults must be an object"),
    (0, import_express_validator.check)("credential.type").exists({ checkFalsy: true }).withMessage("type is required").equals("public-key").withMessage('type must be "public-key"')
  ],
  startAuthentication: [
    (0, import_express_validator.check)("email").isEmail().withMessage("Please provide a valid email address").normalizeEmail()
  ],
  finishAuthentication: [
    (0, import_express_validator.check)("email").isEmail().withMessage("Please provide a valid email address").normalizeEmail(),
    (0, import_express_validator.check)("credential.id").exists({ checkFalsy: true }).withMessage("id is required").isString().withMessage("id must be a string").matches(/^[A-Za-z0-9\-_]+$/).withMessage("id must be a valid Base64URL string"),
    (0, import_express_validator.check)("credential.rawId").exists({ checkFalsy: true }).withMessage("rawId is required").isString().withMessage("rawId must be a string").matches(/^[A-Za-z0-9\-_]+$/).withMessage("rawId must be a valid Base64URL string"),
    (0, import_express_validator.check)("credential.response").exists({ checkFalsy: true }).withMessage("response is required").isObject().withMessage("response must be an object"),
    (0, import_express_validator.check)("credential.response.clientDataJSON").exists({ checkFalsy: true }).withMessage("clientDataJSON is required").isString().withMessage("clientDataJSON must be a string").matches(/^[A-Za-z0-9\-_]+$/).withMessage("clientDataJSON must be a valid Base64URL string"),
    (0, import_express_validator.check)("credential.response.attestationObject").exists({ checkFalsy: true }).withMessage("attestationObject is required").isString().withMessage("attestationObject must be a string").matches(/^[A-Za-z0-9\-_]+$/).withMessage("attestationObject must be a valid Base64URL string"),
    (0, import_express_validator.check)("credential.authenticatorAttachment").optional().isIn(["platform", "cross-platform"]).withMessage(
      'authenticatorAttachment must be "platform" or "cross-platform"'
    ),
    (0, import_express_validator.check)("credential.clientExtensionResults").exists().withMessage("clientExtensionResults is required").isObject().withMessage("clientExtensionResults must be an object"),
    (0, import_express_validator.check)("credential.type").exists({ checkFalsy: true }).withMessage("type is required").equals("public-key").withMessage('type must be "public-key"')
  ],
  finish2FASetup: [
    (0, import_express_validator.check)("totp").trim().notEmpty().withMessage("TOTP is required"),
    (0, import_express_validator.check)("secret").trim().notEmpty().withMessage("Secret is required")
  ],
  updateProfile: [
    (0, import_express_validator.check)("personalInfo.familyName").optional().isString().withMessage("Family name must be a string"),
    (0, import_express_validator.check)("personalInfo.givenName").optional().isString().withMessage("Given name must be a string"),
    (0, import_express_validator.check)("personalInfo.phone").exists({ checkFalsy: true }).withMessage("Phone is required").isMobilePhone(["bn-BD"]).withMessage("Phone must be valid"),
    (0, import_express_validator.check)("personalInfo.dateOfBirth").exists({ checkFalsy: true }).withMessage("Date of birth is required").isISO8601().toDate().withMessage("Date of birth must be valid"),
    (0, import_express_validator.check)("personalInfo.gender").notEmpty().withMessage("Gender is required").optional().isIn(["male", "female", "other"]).withMessage("Gender must be male, female, or other"),
    (0, import_express_validator.check)("personalInfo.nationality").optional({ nullable: true, checkFalsy: true }).isString().withMessage("Nationality must be a string"),
    (0, import_express_validator.check)("personalInfo.address").optional({ nullable: true, checkFalsy: true }).isString().withMessage("Address must be a string"),
    (0, import_express_validator.check)("personalInfo.socialLinks.facebook").optional({ nullable: true, checkFalsy: true }).isURL().withMessage("Facebook must be a valid URL"),
    (0, import_express_validator.check)("personalInfo.socialLinks.twitter").optional({ nullable: true, checkFalsy: true }).isURL().withMessage("Twitter must be a valid URL"),
    (0, import_express_validator.check)("personalInfo.socialLinks.instagram").optional({ nullable: true, checkFalsy: true }).isURL().withMessage("Instagram must be a valid URL"),
    (0, import_express_validator.check)("personalInfo.socialLinks.youtube").optional({ nullable: true, checkFalsy: true }).isURL().withMessage("Youtube must be a valid URL"),
    (0, import_express_validator.check)("personalInfo.emergencyContacts").optional({ nullable: true, checkFalsy: true }).isArray().withMessage("Emergency contacts must be an array")
  ],
  verifyBackupCode: [
    (0, import_express_validator.check)("code").trim().notEmpty().withMessage("Backup code is required")
  ],
  verify2FASignIn: [
    (0, import_express_validator.check)("totp").trim().notEmpty().withMessage("TOTP is required")
  ],
  startEmailChange: [
    (0, import_express_validator.check)("newEmail").trim().notEmpty().withMessage("New email is required").isEmail().withMessage("Please enter a valid email").normalizeEmail(),
    (0, import_express_validator.check)("confirmEmail").trim().notEmpty().withMessage("Please confirm your email").isEmail().withMessage("Please enter a valid email").normalizeEmail().custom((value, { req }) => value === req.body.newEmail).withMessage("Emails do not match").custom((value, { req }) => value !== req.self?.personalInfo.email).withMessage("New email must be different from current email"),
    (0, import_express_validator.check)("password").notEmpty().withMessage("Password is required for verification")
  ],
  finishEmailChange: [
    (0, import_express_validator.check)("code").trim().notEmpty().withMessage("Code is required"),
    (0, import_express_validator.param)("token").trim().notEmpty().withMessage("Token is required")
  ],
  disconnectOauth: [
    (0, import_express_validator.check)("email").trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Please enter a valid email").normalizeEmail(),
    (0, import_express_validator.check)("provider").exists({ checkFalsy: true }).withMessage("Provider is required.").isIn([
      "jwt",
      "google",
      "github",
      "twitter",
      "facebook",
      "discord",
      "linkedin",
      "x"
    ]).withMessage("Invalid provider.")
  ],
  isEmail: [
    (0, import_express_validator.check)("email").isEmail().withMessage("Please provide a valid email address").normalizeEmail()
  ],
  token: [(0, import_express_validator.param)("token").trim().notEmpty().withMessage("Token is required")],
  id: [
    (0, import_express_validator.param)("id").trim().notEmpty().withMessage("ID is required").isMongoId().withMessage("Invalid ID format")
  ]
};

// apps/auth/src/validations/validationRequest.ts
var import_middlewares4 = __toESM(require_dist4());
var import_utils4 = __toESM(require_dist3());
var import_express_validator2 = require("express-validator");
var validationRequest = (req, _, next) => {
  const errors = (0, import_express_validator2.validationResult)(req);
  if (!errors.isEmpty()) {
    const error = new import_middlewares4.ApiError(
      errors.array()[0].msg,
      import_utils4.HttpStatusCode.UNPROCESSABLE_ENTITY
    );
    next(error);
    return;
  }
  req.body = (0, import_express_validator2.matchedData)(req, { locations: ["body"] });
  next();
};

// apps/auth/src/routes/adminRoutes.ts
var upload = (0, import_multer.default)({ storage: import_multer.default.memoryStorage() });
var router = import_express.default.Router();
router.post(
  "/signin",
  authValidations.signin,
  validationRequest,
  adminAuthController.signin,
  adminAuthController.createSession
);
router.post("/refresh-token", adminAuthController.refreshToken);
router.post(
  "/authentication/start",
  authValidations.startAuthentication,
  validationRequest,
  adminAuthController.startAuthentication
);
router.post(
  "/authentication/finish",
  adminAuthController.finishAuthentication(import_configs5.config.SELLER_CLIENT_URL),
  adminAuthController.createSession
);
router.post(
  "/password/reset/start",
  authValidations.isEmail,
  validationRequest,
  adminAuthController.startPasswordReset(import_configs5.config.SELLER_CLIENT_URL)
);
router.patch(
  "/password/reset/finish/:token",
  authValidations.finishPasswordReset,
  validationRequest,
  adminAuthController.finishPasswordReset
);
router.post(
  "/2fa/verify/app/:totp",
  authValidations.verify2FASignIn,
  validationRequest,
  adminAuthController.verify2FASignIn,
  adminAuthController.createSession
);
router.post(
  "/2fa/verify/recovery/:code",
  authValidations.verifyBackupCode,
  validationRequest,
  adminAuthController.verifyBackupCode,
  adminAuthController.createSession
);
router.use(
  adminProtect.validateToken,
  adminProtect.requireAuth,
  adminProtect.restrictTo("admin")
);
router.post("/signout", adminAuthController.signout);
router.post(
  "/signout/:token",
  authValidations.token,
  validationRequest,
  adminAuthController.signoutSession
);
router.post("/signout-all", adminAuthController.signoutAllSession);
router.route("/profile").get(adminAuthController.getProfile).patch(
  upload.single("img"),
  authValidations.updateProfile,
  validationRequest,
  adminAuthController.updateProfile
);
router.get("/sessions", adminAuthController.sessions);
router.post("/registration/start", adminAuthController.startRegistration);
router.post(
  "/registration/finish",
  authValidations.finishRegistration,
  validationRequest,
  adminAuthController.finishRegistration(import_configs5.config.SELLER_CLIENT_URL)
);
router.get("/passkeys", adminAuthController.spyPasskeys);
router.delete(
  "/passkeys/:id",
  authValidations.id,
  validationRequest,
  adminAuthController.unregisterPasskey
);
router.patch(
  "/password/change",
  authValidations.changePassword,
  validationRequest,
  adminAuthController.changePassword
);
router.get("/2fa/setup/start", adminAuthController.start2FASetup);
router.patch(
  "/2fa/setup/finish",
  authValidations.finish2FASetup,
  validationRequest,
  adminAuthController.finish2FASetup
);
router.post(
  "/2fa/backup-codes/generate",
  adminAuthController.startBackupCodesSetup
);
router.get("/2fa/backup-codes/recover", adminAuthController.recoverBackupCodes);
router.post("/2fa/backup-codes/use", adminAuthController.verifyBackupCode);
router.post(
  "/email/change/start",
  authValidations.startEmailChange,
  validationRequest,
  adminAuthController.startEmailChange(
    `${import_configs5.config.SELLER_CLIENT_URL}/account/workflow/sessions/email-change`
  )
);
router.patch(
  "/email/change/finish/:token",
  authValidations.finishEmailChange,
  validationRequest,
  adminAuthController.finishEmailChange
);
router.get(
  "/connect/google",
  (req, res, next) => {
    socialAuthProvider("google", "admin", req.self.id)(req, res, next);
  }
);
router.get(
  "/connect/facebook",
  (req, res, next) => {
    socialAuthProvider("facebook", "admin", req.self.id)(req, res, next);
  }
);
router.get(
  "/connect/twitter",
  (req, res, next) => {
    socialAuthProvider("twitter", "admin", req.self.id)(req, res, next);
  }
);
router.get(
  "/connect/github",
  (req, res, next) => {
    socialAuthProvider("github", "admin", req.self.id)(req, res, next);
  }
);
router.get(
  "/connect/discord",
  (req, res, next) => {
    socialAuthProvider("discord", "admin", req.self.id)(req, res, next);
  }
);
router.patch(
  "/disconnect/oauth",
  authValidations.disconnectOauth,
  validationRequest,
  adminAuthController.disconnectOauth
);
var adminRoutes_default = router;

// apps/auth/src/routes/oauthRoutes.ts
var import_express2 = __toESM(require("express"));
var import_passport3 = __toESM(require("passport"));

// apps/auth/src/services/auth/OAuthService.ts
var import_configs6 = __toESM(require_dist());
var import_middlewares5 = __toESM(require_dist4());
var import_utils5 = __toESM(require_dist3());
var import_mongoose8 = require("mongoose");

// apps/auth/src/models/users/buyerModel.ts
var import_bcryptjs2 = require("bcryptjs");
var import_mongoose6 = require("mongoose");
var BuyerSchema = new import_mongoose6.Schema(
  {
    personalInfo: {
      familyName: { type: String },
      givenName: { type: String },
      email: { type: String, unique: true },
      phone: { type: String, immutable: true },
      dateOfBirth: { type: Date, immutable: true },
      gender: {
        type: String,
        enum: ["male", "female", "other"]
      },
      nationality: { type: String },
      address: { type: String },
      avatar: {
        public_id: { type: String },
        url: { type: String }
      },
      socialLinks: {
        facebook: String,
        twitter: String,
        instagram: String,
        youtube: String
      },
      emergencyContacts: {
        type: [
          {
            name: { type: String },
            phone: { type: String },
            relation: { type: String }
          }
        ],
        select: false
      }
    },
    authentication: {
      password: { type: String, select: false },
      isVerified: { type: Boolean, default: false },
      passKeys: {
        hasPasskeys: { type: Boolean, default: false },
        passkeyCount: { type: Number, default: 0 },
        lastPasskeyUsed: { type: Date }
      },
      twoFA: {
        enabled: { type: Boolean, default: false },
        backupCodes: {
          type: [
            {
              salt: { type: String, required: true, select: false },
              iv: { type: String, required: true, select: false },
              data: { type: String, required: true, select: false }
            }
          ],
          select: false,
          _id: false
        },
        secret: {
          type: {
            salt: { type: String },
            iv: { type: String },
            data: { type: String }
          },
          select: false,
          _id: false
        }
      },
      oauth: {
        type: [
          {
            provider: {
              type: String,
              enum: [
                "jwt",
                "google",
                "github",
                "twitter",
                "facebook",
                "discord",
                "linkedin"
              ],
              default: "jwt"
            },
            email: { type: String },
            _raw: { type: import_mongoose6.Schema.Types.Mixed, select: false }
          }
        ],
        default: []
      }
    },
    role: {
      type: String,
      default: "buyer",
      required: true,
      immutable: true
    },
    sessions: {
      type: [SessionSchema],
      select: false
    }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform(_, ret) {
        const r = ret;
        delete r.authentication?.password;
        return r;
      }
    },
    toObject: {
      virtuals: true,
      versionKey: false,
      transform(_, ret) {
        const r = ret;
        delete r.authentication?.password;
        return r;
      }
    }
  }
);
BuyerSchema.virtual("personalInfo.displayName").get(function() {
  return `${this.personalInfo.familyName} ${this.personalInfo.givenName}`.trim();
});
BuyerSchema.pre(
  "save",
  async function(next) {
    try {
      if (!this.isModified("authentication.password"))
        return next();
      this.authentication.password = await (0, import_bcryptjs2.hash)(
        String(this.authentication.password),
        12
      );
      next();
    } catch (error) {
      next(error);
    }
  }
);
BuyerSchema.methods.isPasswordValid = async function(candidatePassword) {
  return await (0, import_bcryptjs2.compare)(candidatePassword, this.authentication.password ?? "");
};
var Buyer = (0, import_mongoose6.model)("Buyer", BuyerSchema);

// apps/auth/src/models/users/sellerModel.ts
var import_bcryptjs3 = require("bcryptjs");
var import_mongoose7 = require("mongoose");
var SellerSchema = new import_mongoose7.Schema(
  {
    personalInfo: {
      familyName: { type: String },
      givenName: { type: String },
      email: { type: String, unique: true },
      phone: { type: String },
      dateOfBirth: { type: Date },
      gender: {
        type: String,
        enum: ["male", "female", "other", ""],
        default: ""
      },
      nationality: { type: String },
      address: { type: String },
      avatar: {
        public_id: { type: String },
        url: { type: String }
      },
      socialLinks: {
        facebook: String,
        twitter: String,
        instagram: String,
        youtube: String
      },
      emergencyContacts: {
        type: [
          {
            name: { type: String },
            phone: { type: String },
            relation: { type: String }
          }
        ],
        select: false
      }
    },
    authentication: {
      password: { type: String, select: false },
      isVerified: { type: Boolean, default: false },
      passKeys: {
        hasPasskeys: { type: Boolean, default: false },
        passkeyCount: { type: Number, default: 0 },
        lastPasskeyUsed: { type: Date }
      },
      twoFA: {
        enabled: { type: Boolean, default: false },
        backupCodes: {
          type: [
            {
              salt: { type: String, required: true, select: false },
              iv: { type: String, required: true, select: false },
              data: { type: String, required: true, select: false }
            }
          ],
          select: false,
          _id: false
        },
        secret: {
          type: {
            salt: { type: String },
            iv: { type: String },
            data: { type: String }
          },
          select: false,
          _id: false
        }
      },
      oauth: {
        type: [
          {
            _id: false,
            provider: {
              type: String,
              enum: [
                "jwt",
                "google",
                "github",
                "twitter",
                "facebook",
                "discord",
                "linkedin"
              ],
              default: "jwt"
            },
            email: { type: String },
            _raw: { type: import_mongoose7.Schema.Types.Mixed, select: false }
          }
        ],
        default: []
      }
    },
    role: {
      type: String,
      default: "seller",
      required: true,
      immutable: true
    },
    sessions: {
      type: [SessionSchema],
      select: false
    }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform(_, ret) {
        const r = ret;
        delete r.authentication?.password;
        return r;
      }
    },
    toObject: {
      virtuals: true,
      versionKey: false,
      transform(_, ret) {
        const r = ret;
        delete r.authentication?.password;
        return r;
      }
    }
  }
);
SellerSchema.virtual("personalInfo.displayName").get(function() {
  return `${this.personalInfo.familyName} ${this.personalInfo.givenName}`.trim();
});
SellerSchema.pre(
  "save",
  async function(next) {
    try {
      if (!this.isModified("authentication.password"))
        return next();
      this.authentication.password = await (0, import_bcryptjs3.hash)(
        String(this.authentication.password),
        12
      );
      next();
    } catch (error) {
      next(error);
    }
  }
);
SellerSchema.methods.isPasswordValid = async function(candidatePassword) {
  return await (0, import_bcryptjs3.compare)(candidatePassword, this.authentication.password ?? "");
};
var Seller = (0, import_mongoose7.model)("Seller", SellerSchema);

// apps/auth/src/services/auth/OAuthService.ts
var normalizeMail = (email) => {
  if (!email)
    return void 0;
  const [localPart, domain] = email.split("@");
  if (domain.toLowerCase() === "gmail.com") {
    return localPart.replace(/\./g, "") + "@gmail.com";
  }
  return email.toLowerCase();
};
var OAuthService = class {
  oauth = async (req, res, next, provider, options) => {
    const role = req.session.role;
    const profile = req.user;
    const { email, verified, familyName, givenName, avatarUrl } = options.profileExtractor(profile);
    const userId = req.session._id;
    const Model7 = role === "buyer" ? Buyer : role === "admin" ? TeamMember : Seller;
    const engine = new AuthEngine({
      model: Model7,
      role
    });
    if (userId && (0, import_mongoose8.isValidObjectId)(userId)) {
      const user = await Model7.findById(userId);
      if (!user) {
        return next(
          new import_middlewares5.ApiError("User account not found", import_utils5.HttpStatusCode.NOT_FOUND)
        );
      }
      const providerExists = user.authentication.oauth?.some(
        (entry) => entry.provider === provider
      );
      if (!providerExists) {
        await Model7.findByIdAndUpdate(
          { _id: userId },
          {
            $push: {
              "authentication.oauth": {
                provider,
                email,
                _raw: req.user
              }
            }
          },
          { new: true }
        );
      }
      const self = await Model7.findById(userId).exec();
      if (!self) {
        return next(
          new import_middlewares5.ApiError(
            "User account not found or could not be retrieved. Please try signing in again.",
            import_utils5.HttpStatusCode.INTERNAL_SERVER_ERROR
          )
        );
      }
      await engine.engineToolkit.setCacheUser(self);
      res.redirect(
        role === "buyer" ? import_configs6.config.WEB_CLIENT_URL : `${import_configs6.config.SELLER_CLIENT_URL}/account/dashboard/settings/security?provider=${provider}&success=true`
      );
    } else {
      const userExists = await Model7.findOne({
        "personalInfo.email": email
      }).exec();
      if (userExists) {
        const providerExists = userExists.authentication.oauth?.some(
          (entry) => entry.provider === provider
        );
        if (!providerExists) {
          await Model7.findByIdAndUpdate(
            { _id: userExists._id },
            {
              $push: {
                "authentication.oauth": {
                  provider,
                  email,
                  _raw: req.user
                }
              }
            },
            { new: true }
          );
        }
        const self2 = await Model7.findById(userExists._id).exec();
        if (!self2) {
          return next(
            new import_middlewares5.ApiError(
              "User account not found or could not be retrieved. Please try signing in again.",
              import_utils5.HttpStatusCode.BAD_REQUEST
            )
          );
        }
        req.self = self2;
        req.role = role;
        return next();
      }
      const self = await Model7.create({
        "personalInfo.familyName": familyName,
        "personalInfo.givenName": givenName,
        "personalInfo.email": email,
        "personalInfo.avatar.url": avatarUrl,
        "authentication.isVerified": verified,
        "authentication.oauth": [
          { provider, email, _raw: req.user }
        ]
      });
      req.self = self;
      req.role = role;
      next();
    }
  };
  createSession = (0, import_utils5.catchAsync)(
    async (req, res, next) => {
      const user = req.self;
      const role = req.role ?? "buyer";
      const model6 = role === "buyer" ? Buyer : Seller;
      const engine = new AuthEngine({
        model: model6,
        role
      });
      const [accessToken, refreshToken, protectToken] = engine.tokenToolkit.rotateToken(req, {
        id: user.id,
        role: user.role,
        remember: true
      });
      res.cookie(
        ...engine.cookieToolkit.createCookie("access", accessToken, true)
      );
      res.cookie(
        ...engine.cookieToolkit.createCookie("refresh", refreshToken, true)
      );
      res.cookie(
        ...engine.cookieToolkit.createCookie("protect", protectToken, true)
      );
      await engine.engineToolkit.storeSession(req, { user, accessToken });
      try {
        res.redirect(
          role === "buyer" ? import_configs6.config.WEB_CLIENT_URL : `${import_configs6.config.SELLER_CLIENT_URL}/account/dashboard/overview?provider=google&success=true`
        );
      } catch (error) {
        if (!res.headersSent) {
          engine.cookieToolkit.clearAllCookies(res);
        }
        next(error);
      }
    }
  );
  googleAuth = (0, import_utils5.catchAsync)(
    async (req, res, next) => {
      await this.oauth(req, res, next, "google", {
        profileExtractor: (profile) => ({
          email: normalizeMail(profile._json?.email),
          verified: profile._json?.email_verified,
          familyName: profile._json?.given_name,
          givenName: profile._json?.family_name,
          avatarUrl: profile._json.picture
        })
      });
    }
  );
  githubAuth = (0, import_utils5.catchAsync)(
    async (req, res, next) => {
      await this.oauth(req, res, next, "github", {
        profileExtractor: (profile) => ({
          email: normalizeMail(profile._json?.email),
          verified: true,
          familyName: profile._json?.name?.split(" ")[0],
          givenName: profile._json?.name?.split(" ")[1],
          avatarUrl: profile._json.avatar_url
        })
      });
    }
  );
  twitterAuth = (0, import_utils5.catchAsync)(
    async (req, res, next) => {
      await this.oauth(req, res, next, "twitter", {
        profileExtractor: (profile) => ({
          email: normalizeMail(profile._json?.email),
          verified: true,
          familyName: profile._json?.name?.split(" ")[0],
          givenName: profile._json?.name?.split(" ")[1],
          avatarUrl: profile._json.profile_image_url
        })
      });
    }
  );
  facebookAuth = (0, import_utils5.catchAsync)(
    async (req, res, next) => {
      await this.oauth(req, res, next, "facebook", {
        profileExtractor: (profile) => ({
          email: normalizeMail(profile._json?.email || profile._json.id),
          verified: true,
          familyName: profile._json?.name?.split(" ")[0],
          givenName: profile._json?.name?.split(" ")[1],
          avatarUrl: profile._json.picture?.data?.url
        })
      });
    }
  );
  discordAuth = (0, import_utils5.catchAsync)(
    async (req, res, next) => {
      await this.oauth(req, res, next, "discord", {
        profileExtractor: (profile) => ({
          email: normalizeMail(profile.email),
          verified: profile.verified,
          familyName: profile.global_name?.split(" ")[0],
          givenName: profile.global_name?.split(" ")[1],
          avatarUrl: `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.png`
        })
      });
    }
  );
  get oauthToolkit() {
    return {
      oauth: this.oauth.bind(this),
      createSession: this.createSession.bind(this),
      googleAuth: this.googleAuth.bind(this),
      githubAuth: this.githubAuth.bind(this),
      twitterAuth: this.twitterAuth.bind(this),
      facebookAuth: this.facebookAuth.bind(this),
      discordAuth: this.discordAuth.bind(this)
    };
  }
};

// apps/auth/src/controllers/oauthController.ts
var oauthController = new OAuthService();

// apps/auth/src/routes/oauthRoutes.ts
var router2 = import_express2.default.Router();
var oauthProviders = [
  { strategy: "google", controllerMethod: oauthController.googleAuth },
  { strategy: "github", controllerMethod: oauthController.githubAuth },
  { strategy: "facebook", controllerMethod: oauthController.facebookAuth },
  { strategy: "twitter", controllerMethod: oauthController.twitterAuth },
  { strategy: "discord", controllerMethod: oauthController.discordAuth }
];
oauthProviders.forEach(({ strategy, controllerMethod }) => {
  router2.get(
    `/${strategy}/callback`,
    (req, res, next) => {
      import_passport3.default.authenticate(
        strategy,
        { session: false },
        (err, user, info) => {
          if (err || !user) {
            res.status(401).json({ message: "OAuth login failed", error: err, info });
            return;
          }
          req.user = user;
          next();
        }
      )(req, res, next);
    },
    controllerMethod,
    oauthController.createSession
  );
});
var oauthRoutes_default = router2;

// apps/auth/src/routes/sellerRoutes.ts
var import_configs7 = __toESM(require_dist());
var import_express3 = __toESM(require("express"));
var import_multer2 = __toESM(require("multer"));

// apps/auth/src/controllers/sellerAuthController.ts
var import_protect5 = __toESM(require_dist6());
var sellerAuthController = new AuthService({
  model: Seller,
  role: "seller"
});
var protect = new import_protect5.Protect({
  role: "seller"
});

// apps/auth/src/routes/sellerRoutes.ts
var upload2 = (0, import_multer2.default)({ storage: import_multer2.default.memoryStorage() });
var router3 = import_express3.default.Router();
router3.post(
  "/signup",
  authValidations.signup,
  validationRequest,
  sellerAuthController.signup
);
router3.post(
  "/signup/verify",
  authValidations.verify,
  validationRequest,
  sellerAuthController.verify
);
router3.post(
  "/signin",
  authValidations.signin,
  validationRequest,
  sellerAuthController.signin,
  sellerAuthController.createSession
);
router3.post("/refresh-token", sellerAuthController.refreshToken);
router3.post(
  "/authentication/start",
  authValidations.startAuthentication,
  validationRequest,
  sellerAuthController.startAuthentication
);
router3.post(
  "/authentication/finish",
  sellerAuthController.finishAuthentication(import_configs7.config.SELLER_CLIENT_URL),
  sellerAuthController.createSession
);
router3.post(
  "/password/reset/start",
  authValidations.isEmail,
  validationRequest,
  sellerAuthController.startPasswordReset(import_configs7.config.SELLER_CLIENT_URL)
);
router3.patch(
  "/password/reset/finish/:token",
  authValidations.finishPasswordReset,
  validationRequest,
  sellerAuthController.finishPasswordReset
);
router3.post(
  "/2fa/verify/app",
  authValidations.verify2FASignIn,
  validationRequest,
  sellerAuthController.verify2FASignIn,
  sellerAuthController.createSession
);
router3.post(
  "/2fa/verify/recovery",
  authValidations.verifyBackupCode,
  validationRequest,
  sellerAuthController.verifyBackupCode,
  sellerAuthController.createSession
);
router3.get("/google", socialAuthProvider("google", "seller"));
router3.get("/github", socialAuthProvider("github", "seller"));
router3.get("/facebook", socialAuthProvider("facebook", "seller"));
router3.get("/twitter", socialAuthProvider("twitter", "seller"));
router3.get("/discord", socialAuthProvider("discord", "seller"));
router3.use(
  protect.validateToken,
  protect.requireAuth,
  protect.restrictTo("seller")
);
router3.post("/signout", sellerAuthController.signout);
router3.post(
  "/signout/:token",
  authValidations.token,
  validationRequest,
  sellerAuthController.signoutSession
);
router3.post("/signout-all", sellerAuthController.signoutAllSession);
router3.route("/profile").get(sellerAuthController.getProfile).patch(
  upload2.single("img"),
  authValidations.updateProfile,
  validationRequest,
  sellerAuthController.updateProfile
);
router3.get("/sessions", sellerAuthController.sessions);
router3.post("/registration/start", sellerAuthController.startRegistration);
router3.post(
  "/registration/finish",
  authValidations.finishRegistration,
  validationRequest,
  sellerAuthController.finishRegistration(import_configs7.config.SELLER_CLIENT_URL)
);
router3.get("/passkeys", sellerAuthController.spyPasskeys);
router3.delete(
  "/passkeys/:id",
  authValidations.id,
  validationRequest,
  sellerAuthController.unregisterPasskey
);
router3.patch(
  "/password/change",
  authValidations.changePassword,
  validationRequest,
  sellerAuthController.changePassword
);
router3.get("/2fa/setup/start", sellerAuthController.start2FASetup);
router3.patch(
  "/2fa/setup/finish",
  authValidations.finish2FASetup,
  validationRequest,
  sellerAuthController.finish2FASetup
);
router3.patch("/2fa/remove", sellerAuthController.remove2FA);
router3.post(
  "/2fa/backup-codes/generate",
  sellerAuthController.startBackupCodesSetup
);
router3.get(
  "/2fa/backup-codes/recover",
  sellerAuthController.recoverBackupCodes
);
router3.post("/2fa/backup-codes/use", sellerAuthController.verifyBackupCode);
router3.post(
  "/email/change/start",
  authValidations.startEmailChange,
  validationRequest,
  sellerAuthController.startEmailChange(
    `${import_configs7.config.SELLER_CLIENT_URL}/account/workflow/sessions/email-change`
  )
);
router3.patch(
  "/email/change/finish/:token",
  authValidations.finishEmailChange,
  validationRequest,
  sellerAuthController.finishEmailChange
);
router3.get(
  "/connect/google",
  (req, res, next) => {
    socialAuthProvider("google", "seller", req.self.id)(req, res, next);
  }
);
router3.get(
  "/connect/facebook",
  (req, res, next) => {
    socialAuthProvider("facebook", "seller", req.self.id)(req, res, next);
  }
);
router3.get(
  "/connect/twitter",
  (req, res, next) => {
    socialAuthProvider("twitter", "seller", req.self.id)(req, res, next);
  }
);
router3.get(
  "/connect/github",
  (req, res, next) => {
    socialAuthProvider("github", "seller", req.self.id)(req, res, next);
  }
);
router3.get(
  "/connect/discord",
  (req, res, next) => {
    socialAuthProvider("discord", "seller", req.self.id)(req, res, next);
  }
);
router3.patch(
  "/disconnect/oauth",
  authValidations.disconnectOauth,
  validationRequest,
  sellerAuthController.disconnectOauth
);
var sellerRoutes_default = router3;

// apps/auth/src/app.ts
var app = (0, import_express4.default)();
if (process.env.NODE_ENV === "development") {
  app.use((0, import_morgan.default)("dev"));
}
app.set("view engine", "ejs");
app.set("trust proxy", 1);
var redisStore = new import_connect_redis.RedisStore({
  client: import_cloud3.nodeClient,
  prefix: "devmun:",
  ttl: 5 * 60
});
app.use(
  (0, import_express_session.default)({
    store: redisStore,
    secret: "your-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 5 * 60 * 1e3,
      httpOnly: true,
      sameSite: "lax"
    }
  })
);
initializePassport();
app.use(import_passport4.default.initialize());
app.use(import_passport4.default.session());
import_passport4.default.serializeUser((user, done) => {
  done(null, user);
});
import_passport4.default.deserializeUser((user, done) => {
  done(null, user);
});
app.use(import_body_parser.default.json({ limit: "50kb" }));
app.use(import_body_parser.default.urlencoded({ extended: true, limit: "50kb" }));
app.use((0, import_cookie_parser.default)(import_configs8.config.COOKIE_SECRET));
app.use(
  (0, import_ipinfo_express.default)({
    token: import_configs8.config.IPINFO_KEY,
    cache: null,
    timeout: 5e3,
    ipSelector: import_ipinfo_express.defaultIPSelector
  })
);
app.use(
  (0, import_cors.default)({
    origin: [
      import_configs8.config.WEB_CLIENT_URL,
      import_configs8.config.SELLER_CLIENT_URL,
      import_configs8.config.ADMIN_CLIENT_URL
    ],
    allowedHeaders: ["Content-Type", "Authorization", "Auth"],
    credentials: true,
    optionsSuccessStatus: 200
  })
);
app.use(import_express_useragent.default.express());
var formatMemory = (bytes) => {
  const mb = bytes / (1024 * 1024);
  const gb = bytes / (1024 * 1024 * 1024);
  return {
    bytes,
    mb: Number(mb.toFixed(2)),
    gb: Number(gb.toFixed(2))
  };
};
app.get("/", async (req, res) => {
  const memoryUsage = process.memoryUsage();
  const cpuInfo = import_os.default.cpus();
  const totalRAM = import_os.default.totalmem();
  const freeRAM = import_os.default.freemem();
  res.status(200).json({
    status: "success",
    message: "\u{1F680} Welcome to Auth! Your API is running perfectly.",
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    uptimeSeconds: process.uptime(),
    environment: import_configs8.config.NODE_ENV,
    version: "1.0.0",
    system: {
      ram: {
        total: formatMemory(totalRAM),
        free: formatMemory(freeRAM),
        used: formatMemory(totalRAM - freeRAM)
      },
      memoryUsage: {
        rss: formatMemory(memoryUsage.rss),
        heapTotal: formatMemory(memoryUsage.heapTotal),
        heapUsed: formatMemory(memoryUsage.heapUsed),
        external: formatMemory(memoryUsage.external)
      },
      cpu: {
        cores: cpuInfo.length,
        model: cpuInfo[0]?.model,
        speedMHz: cpuInfo[0]?.speed
      }
    },
    client: {
      ip: req.ip,
      userAgent: req.useragent
    }
  });
});
app.use("/admin", adminRoutes_default);
app.use("/seller", sellerRoutes_default);
app.use("/oauth", oauthRoutes_default);
app.all(/(.*)/, (req, res, next) => {
  return next(
    new import_middlewares6.ApiError(
      `Can't find ${req.originalUrl} on this server!`,
      import_utils6.HttpStatusCode.NOT_FOUND
    )
  );
});
app.use(import_middlewares6.globalErrorHandler);
var app_default = app;

// apps/auth/src/configs/initializeConnection.ts
var import_cloud4 = __toESM(require_dist2());
var import_configs9 = __toESM(require_dist());
async function initializeMongoDB() {
  try {
    await (0, import_cloud4.db)(import_configs9.config.DB);
    console.log("\u2705 Connected to MongoDB \u{1F343}");
  } catch (error) {
    console.error("\u274C MongoDB \u{1F343} Connection Error:", error.message);
    process.exit(1);
  }
}
async function initializeRedis() {
  const nodeRedis = await import_cloud4.nodeClient.connect();
  console.log("\u2705 Node Redis \u{1F517} Client Connection Successful", nodeRedis);
  const upstashRedis = await import_cloud4.upstashClient.ping();
  console.log("\u2705 Upstash Redis \u{1F6E0}\uFE0F  Connection Successful:", upstashRedis);
}
async function initializeCloudinary() {
  const result = await import_cloud4.cloudinary.api.ping();
  console.log("\u2705 Cloudinary \u2601\uFE0F  Connection Successful:", result.status);
}

// apps/auth/src/main.ts
var httpServer = import_http.default.createServer(app_default);
var io = new import_socket.Server(httpServer, {
  cors: {
    origin: import_configs10.config.SELLER_CLIENT_URL,
    methods: ["GET", "POST"],
    credentials: true
  }
});
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});
async function gracefulShutdown(server, signal) {
  console.log(`
${signal} signal received: Closing HTTP server...`);
  server.close(async () => {
    console.log("\u2705 HTTP server closed \u{1F6D1}");
    try {
      await import_cloud5.nodeClient.quit();
      console.log("\u2705 Node Redis client disconnected \u{1F50C}");
    } catch (error) {
      console.error(
        "\u274C Error disconnecting Node Redis client \u{1F50C}:",
        error.message
      );
    }
    process.exit(0);
  });
}
(async function initializeApplication() {
  try {
    await initializeMongoDB();
    await initializeRedis();
    await initializeCloudinary();
    import_cloud5.upstashClient.publish("chat", "I love you tayepa");
  } catch (error) {
    console.error(
      "\u274C Application Initialization Failed \u{1F4A5}:",
      error.message
    );
    process.exit(1);
  }
})();
httpServer.listen(Number(import_configs10.config.AUTH_PORT), () => {
  console.log(
    `\u{1F680} Auth server is running on port ${import_configs10.config.AUTH_PORT} in ${import_configs10.config.NODE_ENV}`
  );
});
["SIGINT", "SIGTERM"].forEach(
  (signal) => process.on(signal, () => gracefulShutdown(httpServer, signal))
);
process.on("uncaughtException", (err) => {
  console.error("\u274C UNCAUGHT EXCEPTION! \u{1F4A5} Shutting down...");
  console.error(err.name, err.message);
  process.exit(1);
});
process.on("unhandledRejection", (err) => {
  console.error("\u274C UNHANDLED PROMISE REJECTION \u{1F4A5}:", err.message);
  process.exit(1);
});
