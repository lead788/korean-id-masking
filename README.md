# korean-id-masking — 신분증 이미지 판독·마스킹 (Korean ID document reading and masking)

[![npm](https://img.shields.io/npm/v/korean-id-masking.svg)](https://www.npmjs.com/package/korean-id-masking) [![license](https://img.shields.io/npm/l/korean-id-masking.svg)](LICENSE)

**신분증 이미지를 판독하고 주민번호를 가리는 Node.js 라이브러리.** Read Korean ID document images and mask the resident number.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking) · [개발가이드](https://apick.app/dev_guide/identity_document_id_card?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-id-masking
```

```js
const { maskIdCard } = require('korean-id-masking');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await maskIdCard({ image: 'sample-image' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await maskIdCard({ image: 'sample-image' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**주민등록증 판독·마스킹** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/identity_document_id_card/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/identity_document_id_card \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F image=@./sample.jpg
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [주민등록증 판독·마스킹 개발가이드](https://apick.app/dev_guide/identity_document_id_card?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-id-masking` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-id-masking').maskIdCard({'image':'sample-image'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { maskIdCard } = require('korean-id-masking');

const result = await maskIdCard({ image: 'sample-image' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `maskIdCard()` | 주민등록증 판독·마스킹 | 30P |
| `maskDriverLicense()` | 운전면허증 판독·마스킹 | 30P |
| `maskResidenceCard()` | 외국인등록증 판독·마스킹 | 30P |
| `maskPassport()` | 여권 판독·마스킹 | 30P |
| `maskRrn()` | 주민등록번호 마스킹 | 20P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `maskIdCard(input, options?)` — 주민등록증 판독·마스킹

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 주민등록증 앞면 이미지 하나입니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. PDF·HEIC는 PNG·JPEG로 바꿔 보내세요. |

응답 예시:

```json
{
  "data": {
    "result": {
      "document_type": "id_card",
      "fields": {
        "name": "홍길동",
        "rrn_front": "900101",
        "rrn_back_first": "1",
        "issue_date": "20200115"
      },
      "masked_image": "iVBORw0KGgoAAAANSUhEUgAA...(생략)",
      "image_mime": "image/png",
      "elapsed_ms": 332
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 470,
    "pl_id": 1595643
  }
}
```

### `maskDriverLicense(input, options?)` — 운전면허증 판독·마스킹

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 주민등록번호(또는 외국인등록번호)가 인쇄된 운전면허증 앞면 이미지 하나입니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. |

응답 예시:

```json
{
  "data": {
    "result": {
      "document_type": "driver_license",
      "fields": {
        "name": "홍길동",
        "rrn_front": "900101",
        "rrn_back_first": "1",
        "license_number": "11-22-333333-44",
        "issue_date": "20210520",
        "serial_number": "A1B2C3"
      },
      "masked_image": "iVBORw0KGgoAAAANSUhEUgAA...(생략)",
      "image_mime": "image/png",
      "elapsed_ms": 346
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 490,
    "pl_id": 1595644
  }
}
```

### `maskResidenceCard(input, options?)` — 외국인등록증 판독·마스킹

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 외국인등록증·영주증·외국국적동포 국내거소신고증 중 한 장의 앞면 이미지입니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. |

응답 예시:

```json
{
  "data": {
    "result": {
      "document_type": "residence_card",
      "fields": {
        "registration_number_front": "900101",
        "registration_number_back_first": "5",
        "name": "JOHN SMITH",
        "country_region": "UNITED STATES",
        "residence_status": "거주(F-2)"
      },
      "masked_image": "iVBORw0KGgoAAAANSUhEUgAA...(생략)",
      "image_mime": "image/png",
      "elapsed_ms": 644
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 780,
    "pl_id": 1595641
  }
}
```

### `maskPassport(input, options?)` — 여권 판독·마스킹

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 여권 인적사항면 이미지 하나입니다. 맨 아래 두 줄 코드(MRZ)가 잘리지 않게 촬영해야 합니다. PNG 또는 JPEG만 받으며 50MB 이하입니다. |

응답 예시:

```json
{
  "data": {
    "result": {
      "document_type": "passport",
      "fields": {
        "country_code": "KOR",
        "surname": "HONG",
        "given_names": "GILDONG",
        "korean_name": "홍길동",
        "date_of_birth": "19900101",
        "sex": "M",
        "nationality": "REPUBLIC OF KOREA"
      },
      "masked_image": "iVBORw0KGgoAAAANSUhEUgAA...(생략)",
      "image_mime": "image/png",
      "elapsed_ms": 458
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 610,
    "pl_id": 1595642
  }
}
```

### `maskRrn(input, options?)` — 주민등록번호 마스킹

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 주민등록번호가 들어 있는 이미지 파일 하나입니다. JPG·PNG 등 이미지만 받으며 PDF는 받지 않습니다. 50MB 이하입니다. |
| `type` | string | 필수 | 가림 방식입니다.1: 주민등록번호 13자리 전체를 가림2: 뒷자리 7자리를 가림3: 뒷자리 첫 숫자(성별 자리)만 남기고 나머지 6자리를 가림4: 주민등록번호는 3과 같이(뒷자리 첫 숫자만 남김) 가리고, 번호 뒤의 주소도 함께 가림1~4 외의 값은 입력 오류입니다. |

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 필수 입력값을 넣어 주세요. |
| 400 | - | 이미지 형식의 파일을 보내 주세요. |
| 424 | - | 첨부파일을 함께 보내 주세요. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**이미지는 어떻게 보내나요?**

image 에 Buffer 또는 { path: "파일경로" } 를 넘기면 multipart 로 전송합니다.

**마스킹된 이미지는 어떻게 받나요?**

응답의 result.masked_image 가 base64 문자열입니다. Buffer.from(값, "base64") 로 파일에 저장하세요.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-id-ocr | [npm](https://www.npmjs.com/package/korean-id-ocr) | [GitHub](https://github.com/lead788/korean-id-ocr) |
| korean-id-verify | [npm](https://www.npmjs.com/package/korean-id-verify) | [GitHub](https://github.com/lead788/korean-id-verify) |

## 링크

- [개발가이드](https://apick.app/dev_guide/identity_document_id_card?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-masking)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
