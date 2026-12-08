export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface MaskIdCardInput {
	/** 주민등록증 앞면 이미지 하나입니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. PDF·HEIC는 PNG·JPEG로 바꿔 보내세요. */
	image: Buffer | Uint8Array | Blob | { path: string };
}
/** 주민등록증 판독·마스킹 */
export function maskIdCard(input: MaskIdCardInput, options?: ApickOptions): Promise<ApickResponse>;

export interface MaskDriverLicenseInput {
	/** 주민등록번호(또는 외국인등록번호)가 인쇄된 운전면허증 앞면 이미지 하나입니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
}
/** 운전면허증 판독·마스킹 */
export function maskDriverLicense(input: MaskDriverLicenseInput, options?: ApickOptions): Promise<ApickResponse>;

export interface MaskResidenceCardInput {
	/** 외국인등록증·영주증·외국국적동포 국내거소신고증 중 한 장의 앞면 이미지입니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
}
/** 외국인등록증 판독·마스킹 */
export function maskResidenceCard(input: MaskResidenceCardInput, options?: ApickOptions): Promise<ApickResponse>;

export interface MaskPassportInput {
	/** 여권 인적사항면 이미지 하나입니다. 맨 아래 두 줄 코드(MRZ)가 잘리지 않게 촬영해야 합니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
}
/** 여권 판독·마스킹 */
export function maskPassport(input: MaskPassportInput, options?: ApickOptions): Promise<ApickResponse>;

export interface MaskRrnInput {
	/** 주민등록번호가 들어 있는 이미지 파일 하나입니다. JPG·PNG 등 이미지만 받으며 PDF는 받지 않습니다. 50MB 이하입니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
	/** 가림 방식입니다.1: 주민등록번호 13자리 전체를 가림2: 뒷자리 7자리를 가림3: 뒷자리 첫 숫자(성별 자리)만 남기고 나머지 6자리를 가림4: 주민등록번호는 3과 같이(뒷자리 첫 숫자만 남김) 가리고, 번호 뒤의 주소도 함께 가림1~4 외의 값은 입력 오류입니다. */
	type: string;
}
/** 주민등록번호 마스킹 */
export function maskRrn(input: MaskRrnInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	maskIdCard(input: MaskIdCardInput, options?: ApickOptions): Promise<ApickResponse>;
	maskDriverLicense(input: MaskDriverLicenseInput, options?: ApickOptions): Promise<ApickResponse>;
	maskResidenceCard(input: MaskResidenceCardInput, options?: ApickOptions): Promise<ApickResponse>;
	maskPassport(input: MaskPassportInput, options?: ApickOptions): Promise<ApickResponse>;
	maskRrn(input: MaskRrnInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof maskIdCard;
export default main;
