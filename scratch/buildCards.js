"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildCardsFromParsed = buildCardsFromParsed;
var parse_1 = require("./parse");
function normalizeImageUrl(raw) {
    var value = raw.trim();
    if (!value)
        return undefined;
    if (value.startsWith("/"))
        return value;
    if (value.startsWith("img/"))
        return "/".concat(value);
    try {
        var url = new URL(value);
        if (url.protocol !== "http:" && url.protocol !== "https:")
            return undefined;
        return url.toString();
    }
    catch (_a) {
        return undefined;
    }
}
function splitImageUrls(raw) {
    return raw
        .split(/[;|]+/)
        .map(function (x) { return normalizeImageUrl(x); })
        .filter(function (x) { return Boolean(x); });
}
function splitOptions(raw) {
    var separator = /\r?\n|[;|]+/.test(raw) ? /\r?\n|[;|]+/ : /,+/;
    var options = raw
        .split(separator)
        .map(parse_1.cleanText)
        .filter(Boolean);
    return options.length ? options : undefined;
}
function buildCardsFromParsed(parsed, mapping) {
    if (!mapping.front || !mapping.back) {
        throw new Error("Missing front/back mapping.");
    }
    return parsed.rows
        .map(function (r) {
        var _a, _b, _c, _d, _e, _f, _g;
        var front = (0, parse_1.cleanText)((_a = r[mapping.front]) !== null && _a !== void 0 ? _a : "");
        var back = (0, parse_1.cleanText)((_b = r[mapping.back]) !== null && _b !== void 0 ? _b : "");
        var images = mapping.image ? splitImageUrls((_c = r[mapping.image]) !== null && _c !== void 0 ? _c : "") : [];
        var options = mapping.options ? splitOptions((_d = r[mapping.options]) !== null && _d !== void 0 ? _d : "") : undefined;
        var tags = mapping.tags ? (0, parse_1.splitTags)((_e = r[mapping.tags]) !== null && _e !== void 0 ? _e : "") : [];
        var difficulty = mapping.difficulty
            ? (0, parse_1.cleanText)((_f = r[mapping.difficulty]) !== null && _f !== void 0 ? _f : "") || undefined
            : undefined;
        var priority = mapping.priority
            ? (0, parse_1.cleanText)((_g = r[mapping.priority]) !== null && _g !== void 0 ? _g : "") || undefined
            : undefined;
        return {
            front: front,
            back: back,
            image: images[0],
            imageUrl: images[0],
            images: images.length ? images : undefined,
            options: options,
            tags: tags,
            difficulty: difficulty,
            priority: priority,
        };
    })
        .filter(function (c) { return c.front && c.back; });
}
