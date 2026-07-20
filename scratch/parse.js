"use strict";
var __awaiter =
  (this && this.__awaiter) ||
  function (thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P
        ? value
        : new P(function (resolve) {
            resolve(value);
          });
    }
    return new (P || (P = Promise))(function (resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  };
var __generator =
  (this && this.__generator) ||
  function (thisArg, body) {
    var _ = {
        label: 0,
        sent: function () {
          if (t[0] & 1) throw t[1];
          return t[1];
        },
        trys: [],
        ops: [],
      },
      f,
      y,
      t,
      g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return (
      (g.next = verb(0)),
      (g["throw"] = verb(1)),
      (g["return"] = verb(2)),
      typeof Symbol === "function" &&
        (g[Symbol.iterator] = function () {
          return this;
        }),
      g
    );
    function verb(n) {
      return function (v) {
        return step([n, v]);
      };
    }
    function step(op) {
      if (f) throw new TypeError("Generator is already executing.");
      while ((g && ((g = 0), op[0] && (_ = 0)), _))
        try {
          if (
            ((f = 1),
            y &&
              (t =
                op[0] & 2
                  ? y["return"]
                  : op[0]
                    ? y["throw"] || ((t = y["return"]) && t.call(y), 0)
                    : y.next) &&
              !(t = t.call(y, op[1])).done)
          )
            return t;
          if (((y = 0), t)) op = [op[0] & 2, t.value];
          switch (op[0]) {
            case 0:
            case 1:
              t = op;
              break;
            case 4:
              _.label++;
              return { value: op[1], done: false };
            case 5:
              _.label++;
              y = op[1];
              op = [0];
              continue;
            case 7:
              op = _.ops.pop();
              _.trys.pop();
              continue;
            default:
              if (
                !((t = _.trys), (t = t.length > 0 && t[t.length - 1])) &&
                (op[0] === 6 || op[0] === 2)
              ) {
                _ = 0;
                continue;
              }
              if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) {
                _.label = op[1];
                break;
              }
              if (op[0] === 6 && _.label < t[1]) {
                _.label = t[1];
                t = op;
                break;
              }
              if (t && _.label < t[2]) {
                _.label = t[2];
                _.ops.push(op);
                break;
              }
              if (t[2]) _.ops.pop();
              _.trys.pop();
              continue;
          }
          op = body.call(thisArg, _);
        } catch (e) {
          op = [6, e];
          y = 0;
        } finally {
          f = t = 0;
        }
      if (op[0] & 5) throw op[1];
      return { value: op[0] ? op[1] : void 0, done: true };
    }
  };
var __spreadArray =
  (this && this.__spreadArray) ||
  function (to, from, pack) {
    if (pack || arguments.length === 2)
      for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
        }
      }
    return to.concat(ar || Array.prototype.slice.call(from));
  };
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseText = parseText;
exports.parseFile = parseFile;
exports.parseImportedText = parseImportedText;
exports.autoMap = autoMap;
exports.cleanText = cleanText;
exports.splitTags = splitTags;
var papaparse_1 = __importDefault(require("papaparse"));
var FRONT_KEYS = ["front", "question", "q", "prompt", "term", "שאלה", "חזית"];
var BACK_KEYS = ["back", "answer", "a", "response", "definition", "תשובה", "גב"];
var TAG_KEYS = ["tags", "tag", "category", "categories", "תגיות", "תגית"];
var DIFF_KEYS = ["difficulty", "level", "רמה", "קושי"];
var PRIO_KEYS = ["priority", "importance", "עדיפות"];
var OPTION_KEYS = ["options", "choices", "answer_options", "distractors", "אפשרויות", "מסיחים"];
var IMAGE_KEYS = [
  "images",
  "image",
  "imageurl",
  "image_url",
  "img",
  "picture",
  "figure",
  "diagram",
  "תמונה",
];
var MIN_PARTIAL_MATCH_LENGTH = 2;
function looksLikeHeader(row) {
  var normalize = function (v) {
    return v
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "");
  };
  var normalizedRow = row.map(normalize);
  var headerKeys = __spreadArray(
    __spreadArray(__spreadArray([], FRONT_KEYS, true), BACK_KEYS, true),
    TAG_KEYS,
    true,
  ).map(normalize);
  var joined = normalizedRow.join(" ");
  return (
    headerKeys.some(function (k) {
      return normalizedRow.includes(k);
    }) || /question|answer|front|back|שאלה|תשובה/.test(joined)
  );
}
function stripUtf8Bom(text) {
  return text.replace(/^\uFEFF/, "");
}
function parseText(textInput, options) {
  var _a, _b;
  if (options === void 0) {
    options = {};
  }
  var text = stripUtf8Bom(textInput);
  if (!text.trim()) throw new Error("הקובץ ריק.");
  var result = papaparse_1.default.parse(text, {
    delimiter: (_a = options.delimiter) !== null && _a !== void 0 ? _a : "",
    delimitersToGuess: [",", "\t", ";", "|"],
    skipEmptyLines: true,
  });
  var data = result.data.filter(function (r) {
    return r.length > 0;
  });
  if (data.length === 0) throw new Error("לא נמצאו שורות בקובץ.");
  var hasHeader = looksLikeHeader(data[0]);
  var headers;
  var bodyRows;
  if (hasHeader) {
    headers = data[0].map(function (h, i) {
      return h.trim() || "Column ".concat(i + 1);
    });
    bodyRows = data.slice(1);
  } else {
    var cols = Math.max.apply(
      Math,
      data.map(function (r) {
        return r.length;
      }),
    );
    headers = Array.from({ length: cols }, function (_, i) {
      return "Column ".concat(i + 1);
    });
    bodyRows = data;
  }
  var rows = bodyRows.map(function (r) {
    var obj = {};
    headers.forEach(function (h, i) {
      var _a;
      obj[h] = ((_a = r[i]) !== null && _a !== void 0 ? _a : "").toString();
    });
    return obj;
  });
  return {
    headers: headers,
    rows: rows,
    delimiter: (_b = result.meta.delimiter) !== null && _b !== void 0 ? _b : ",",
    hasHeader: hasHeader,
  };
}
function parseFile(file) {
  return __awaiter(this, void 0, void 0, function () {
    var _a;
    return __generator(this, function (_b) {
      switch (_b.label) {
        case 0:
          _a = parseText;
          return [4 /*yield*/, file.text()];
        case 1:
          return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
      }
    });
  });
}
function parseImportedText(text, options) {
  if (options === void 0) {
    options = {};
  }
  return parseText(text, options);
}
function autoMap(headers) {
  var normalize = function (v) {
    return v
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "");
  };
  var normalized = headers.map(normalize);
  var find = function (keys) {
    var normalizedKeys = keys.map(normalize);
    for (var _i = 0, normalizedKeys_1 = normalizedKeys; _i < normalizedKeys_1.length; _i++) {
      var k = normalizedKeys_1[_i];
      var i = normalized.indexOf(k);
      if (i >= 0) return headers[i];
    }
    var _loop_1 = function (k) {
      var i = normalized.findIndex(function (h) {
        return h.includes(k) || k.includes(h);
      });
      if (i >= 0) return { value: headers[i] };
    };
    for (
      var _a = 0,
        _b = normalizedKeys.filter(function (x) {
          return x.length >= MIN_PARTIAL_MATCH_LENGTH;
        });
      _a < _b.length;
      _a++
    ) {
      var k = _b[_a];
      var state_1 = _loop_1(k);
      if (typeof state_1 === "object") return state_1.value;
    }
    return undefined;
  };
  var front = find(FRONT_KEYS);
  var back = find(BACK_KEYS);
  return {
    front: front !== null && front !== void 0 ? front : headers[0],
    back: back !== null && back !== void 0 ? back : headers[1],
    image: find(IMAGE_KEYS),
    options: find(OPTION_KEYS),
    tags: find(TAG_KEYS),
    difficulty: find(DIFF_KEYS),
    priority: find(PRIO_KEYS),
  };
}
function cleanText(s) {
  return s
    .replace(/&lt;br\s*\/?&gt;/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
function splitTags(raw) {
  if (!raw) return [];
  return raw
    .split(/[,;|]+|\s{2,}/)
    .map(function (t) {
      return t.trim();
    })
    .filter(Boolean);
}
