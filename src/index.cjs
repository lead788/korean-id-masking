'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	maskIdCard: { path: "/rest/identity_document_id_card", method: "POST" },
	maskDriverLicense: { path: "/rest/identity_document_driver_license", method: "POST" },
	maskResidenceCard: { path: "/rest/identity_document_residence_card", method: "POST" },
	maskPassport: { path: "/rest/identity_document_passport", method: "POST" },
	maskRrn: { path: "/rest/hide_rrn", method: "POST" },
};

/** 주민등록증 판독·마스킹 */
function maskIdCard(input, options) {
	return request(OPS.maskIdCard, input, options);
}

/** 운전면허증 판독·마스킹 */
function maskDriverLicense(input, options) {
	return request(OPS.maskDriverLicense, input, options);
}

/** 외국인등록증 판독·마스킹 */
function maskResidenceCard(input, options) {
	return request(OPS.maskResidenceCard, input, options);
}

/** 여권 판독·마스킹 */
function maskPassport(input, options) {
	return request(OPS.maskPassport, input, options);
}

/** 주민등록번호 마스킹 */
function maskRrn(input, options) {
	return request(OPS.maskRrn, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		maskIdCard: bind(maskIdCard),
		maskDriverLicense: bind(maskDriverLicense),
		maskResidenceCard: bind(maskResidenceCard),
		maskPassport: bind(maskPassport),
		maskRrn: bind(maskRrn),
	};
}

module.exports = maskIdCard;
module.exports.default = maskIdCard;
Object.assign(module.exports, { maskIdCard, maskDriverLicense, maskResidenceCard, maskPassport, maskRrn, createClient, ApickError });
